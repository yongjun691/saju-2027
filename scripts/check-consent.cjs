// Offline checks for cookie consent: storage, Consent Mode signals, ad script gating and held events.
const assert = require("node:assert/strict");
const fs = require("node:fs");
const ts = require("typescript");
const read = file => fs.readFileSync(file, "utf8");
function load(file, imports, globals) {
  const { outputText } = ts.transpileModule(read(file), { fileName: file, compilerOptions: {
    target: ts.ScriptTarget.ES2022, module: ts.ModuleKind.CommonJS, jsx: ts.JsxEmit.ReactJSX } });
  const out = {};
  new Function("exports", "require", ...Object.keys(globals), outputText)(out,
    key => imports[key] ?? require(key), ...Object.values(globals));
  return out;
}
function browser({ saved, blocked = false } = {}) {
  const store = new Map(Object.entries(saved ?? {})), listeners = new Map(), nodes = [], cookies = [];
  const window = {
    addEventListener: (name, fn) => listeners.set(name, [...(listeners.get(name) ?? []), fn]),
    removeEventListener: (name, fn) => listeners.set(name, (listeners.get(name) ?? []).filter(f => f !== fn)),
    dispatchEvent: event => (listeners.get(event.type) ?? []).forEach(fn => fn(event)),
    setTimeout,
  };
  const deny = () => { throw new Error("blocked"); };
  const localStorage = blocked ? { getItem: deny, setItem: deny, removeItem: deny } : {
    getItem: key => store.get(key) ?? null, setItem: (key, value) => store.set(key, value), removeItem: key => store.delete(key) };
  const placed = [{ removed: false, remove() { this.removed = true; } }];
  const document = {
    getElementById: id => nodes.find(n => n.id === id) ?? null,
    createElement: () => ({}), head: { appendChild: node => nodes.push(node) },
    querySelectorAll: () => placed,
    get cookie() { return "_ga=1; _ga_ABC=2; saju_lang=en; __gads=3"; }, set cookie(value) { cookies.push(value); },
  };
  const globals = { window, localStorage, document, location: { hostname: "www.saju2027.com" },
    Event: class { constructor(type) { this.type = type; } } };
  const consent = load("src/lib/consent.ts", {}, globals);
  const scripts = load("src/lib/consent-scripts.ts", {}, globals);
  return { window, store, nodes, cookies, placed, globals, consent, scripts };
}
const key = "saju.consent.v1";
const record = value => JSON.stringify({ v: 1, analytics: true, ads: true, at: new Date().toISOString(), ...value });

// Nothing optional is allowed before a choice, on the server or in the browser.
{
  const { consent } = browser();
  assert.deepEqual(consent.serverConsent(), { ready: false, decided: false, analytics: false, ads: false });
  assert.deepEqual(consent.readConsent(), { ready: true, decided: false, analytics: false, ads: false });
  assert.equal(consent.readConsent(), consent.readConsent(), "snapshots must be stable for React");
}
// A choice persists with its version and time, replaces the old Adsterra-only key and notifies at once.
{
  const { consent, store } = browser({ saved: { "saju.adsterra.v1": "allow" } });
  assert.equal(consent.readConsent().decided, false, "an Adsterra-only answer does not cover the wider question");
  let calls = 0;
  const stop = consent.subscribeConsent(() => calls++);
  consent.saveConsent({ analytics: false, ads: true });
  assert.equal(calls, 1);
  assert.deepEqual(consent.readConsent(), { ready: true, decided: true, analytics: false, ads: true });
  const saved = JSON.parse(store.get(key));
  assert.equal(saved.v, 1);
  assert.ok(Date.now() - Date.parse(saved.at) < 5000);
  assert.ok(!store.has("saju.adsterra.v1"));
  stop();
  consent.saveConsent({ analytics: false, ads: false });
  assert.equal(calls, 1);
  assert.equal(consent.readConsent().ads, false);
}
for (const bad of ["", "{", "null", "[]", record({ v: 0 }), record({ ads: "yes" }), record({ at: "never" }),
  record({ at: new Date(Date.now() - 366 * 86400000).toISOString() })]) {
  const { consent } = browser({ saved: { [key]: bad } });
  assert.deepEqual(consent.readConsent(), { ready: true, decided: false, analytics: false, ads: false }, bad);
}
{
  const { consent } = browser({ blocked: true });
  assert.equal(consent.readConsent().decided, false);
  consent.saveConsent({ analytics: true, ads: true });
  assert.equal(consent.readConsent().ads, true, "blocked storage keeps the choice for this page");
}
// Regions are classified now and all ask first.
{
  const { consentPolicy } = browser().consent;
  for (const [country, region] of [["DE", "eea"], ["NO", "eea"], ["GB", "uk"], ["CH", "ch"], ["US", "us"], ["KR", "other"], ["", "other"]]) {
    assert.deepEqual(consentPolicy(country), { region, before: { analytics: false, ads: false } });
  }
}
// Consent Mode v2: denied default first, one update per change, clean-up after withdrawal.
{
  const { scripts, window, cookies } = browser();
  const signal = () => window.dataLayer.map(args => Array.from(args));
  scripts.applyConsentMode({ analytics: false, ads: false }, "G-ABC");
  assert.deepEqual(signal(), [["consent", "default", { ad_storage: "denied", ad_user_data: "denied", ad_personalization: "denied", analytics_storage: "denied" }]]);
  assert.equal(window["ga-disable-G-ABC"], true);
  assert.equal(Object.prototype.toString.call(window.dataLayer[0]), "[object Arguments]", "gtag.js ignores plain arrays");
  scripts.applyConsentMode({ analytics: true, ads: false }, "G-ABC");
  assert.deepEqual(signal()[1], ["consent", "update", { ad_storage: "denied", ad_user_data: "denied", ad_personalization: "denied", analytics_storage: "granted" }]);
  assert.equal(window["ga-disable-G-ABC"], false);
  scripts.applyConsentMode({ analytics: true, ads: true }, "G-ABC");
  assert.deepEqual(signal()[2][2], { ad_storage: "granted", ad_user_data: "granted", ad_personalization: "granted", analytics_storage: "granted" });
  scripts.applyConsentMode({ analytics: true, ads: true }, "G-ABC");
  assert.equal(signal().length, 3);
  cookies.length = 0;
  scripts.applyConsentMode({ analytics: false, ads: false }, "G-ABC");
  assert.equal(cookies.length, 0, "cookies are cleared only after an explicit choice");
  scripts.clearCookies({ analytics: false, ads: false });
  assert.ok(cookies.some(c => c.startsWith("_ga=;")) && cookies.some(c => c.startsWith("_ga_ABC=;")) && cookies.some(c => c.startsWith("__gads=;")));
  assert.ok(!cookies.some(c => c.startsWith("saju_lang")), "essential cookies stay");
}
// AdSense loads only after consent, once, and is paused and cleared after withdrawal.
{
  const { scripts, nodes, window, placed } = browser();
  scripts.setAdsense(false, "ca-pub-1");
  assert.equal(nodes.length, 0);
  assert.equal(window.adsbygoogle, undefined);
  scripts.setAdsense(true, "ca-pub-1");
  scripts.setAdsense(true, "ca-pub-1");
  assert.equal(nodes.length, 1);
  assert.match(nodes[0].src, /^https:\/\/pagead2\.googlesyndication\.com\/pagead\/js\/adsbygoogle\.js\?client=ca-pub-1$/);
  scripts.setAdsense(false, "ca-pub-1");
  assert.equal(window.adsbygoogle.pauseAdRequests, 1);
  assert.ok(placed[0].removed);
  scripts.setAdsense(true, "ca-pub-1");
  assert.equal(window.adsbygoogle.pauseAdRequests, 0);
}
// Events wait for an answer in memory, then go out in order or are dropped.
for (const allow of [true, false]) {
  const { consent, window, globals } = browser();
  const sent = [];
  const { quizEvent } = load("src/lib/quiz-events.ts", { "./consent": consent,
    "@next/third-parties/google": { sendGAEvent: (...args) => sent.push(args[1]) } },
    { ...globals, process: { env: { NEXT_PUBLIC_GA_ID: "offline" } } });
  window.gtag = () => {};
  quizEvent("quiz_visit", "money", "en");
  quizEvent("test_start", "money", "en");
  assert.deepEqual(sent, []);
  consent.saveConsent({ analytics: allow, ads: false });
  assert.deepEqual(sent, allow ? ["quiz_visit", "test_start"] : []);
  quizEvent("result_view", "money", "en");
  assert.equal(sent.length, allow ? 3 : 0);
  consent.saveConsent({ analytics: false, ads: false });
  quizEvent("share_click", "money", "en");
  assert.equal(sent.length, allow ? 3 : 0);
}
// No tracker or ad tag may sit in the document outside the consent gate.
const layout = read("src/app/layout.tsx");
assert.doesNotMatch(layout, /<script|<GoogleAnalytics|<Analytics/);
assert.match(layout, /<ConsentProvider>/);
assert.match(layout, /google-adsense-account/);
const files = fs.readdirSync("src", { recursive: true }).filter(f => /\.tsx?$/.test(f)).map(f => "src/" + f.replaceAll("\\", "/"));
for (const file of files) {
  const text = read(file);
  assert.doesNotMatch(text, /Allow ads/, file);
  if (/pagead2\.googlesyndication/.test(text)) assert.equal(file, "src/lib/consent-scripts.ts");
  if (/bauval\.org/.test(text)) assert.equal(file, "src/app/en/FortuneBanner.tsx");
}
const ui = read("src/components/Consent.tsx");
for (const text of ["Your privacy matters", "We use cookies to improve your experience, measure traffic and show ads. You can change your preferences anytime.",
  "Accept All", "Reject All", "Settings"]) assert.ok(ui.includes('"' + text + '"'), text);
assert.match(read("src/components/SiteFooter.tsx"), /Cookie Settings/);
console.log("PASS consent storage, Consent Mode v2, script gating, held events and banner wording");

// Only a boolean leaves the server. Never cache one visitor's region for others.
{
  const policy = load("src/lib/consent.ts", {}, {});
  const route = load("src/app/api/ad-region/route.ts", { "@/lib/consent": policy }, { Response });
  for (const country of ["US", "CA", "KR", "GB", "FR", "DE", "NO", "CH", "XX", ""]) {
    const response = route.GET(new Request("https://example.test/api/ad-region", {
      headers: country ? { "x-vercel-ip-country": country } : {}
    }));
    assert.match(response.headers.get("Cache-Control"), /no-store/);
    response.json().then(body => assert.deepEqual(body, { googleAds: ["US","CA","KR"].includes(country) }));
  }
}
