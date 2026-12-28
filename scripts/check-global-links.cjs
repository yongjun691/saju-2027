// Offline checks for country routing, OneLink mode, link validation and in-app return visits.
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const load = require("./load-ts.cjs");
let failed = 0;
function test(name, run) {
  try { run(); console.log("PASS " + name); }
  catch (error) { failed++; console.error("FAIL " + name + "\n  " + error.message.split("\n").slice(0, 6).join("\n  ")); }
}

const { marketFor, productSearch } = load("src/lib/amazon");
const local = { AMAZON_TAG_CA: "unit-ca-20", AMAZON_TAG_GB: "unit-gb-21" };
test("local mode picks the store that has its own tracking ID", () => {
  assert.equal(marketFor("CA", local).host, "www.amazon.ca");
  assert.equal(marketFor("GB", local).host, "www.amazon.co.uk");
  assert.equal(marketFor("US", local).tag, "saju2027-20");
});
test("OneLink mode sends one US link to every country and ignores local tags", () => {
  for (const country of ["US", "CA", "GB", "DE", "FR", "BR", "NZ"]) {
    assert.deepEqual(marketFor(country, { ...local, AMAZON_LINK_MODE: "onelink" }),
      { country: "US", host: "www.amazon.com", tag: "saju2027-20" });
  }
});
test("an unrecognized mode falls back to the US store", () => {
  assert.equal(marketFor("CA", { ...local, AMAZON_LINK_MODE: "both" }).country, "US");
});
test("Korea and unknown locations never receive a store in either mode", () => {
  for (const mode of ["", "local", "onelink"]) for (const country of ["KR", ""]) {
    assert.equal(marketFor(country, { ...local, AMAZON_LINK_MODE: mode }), null);
  }
});
test("a US tag pasted into another country is ignored", () => {
  assert.equal(marketFor("CA", { AMAZON_TAG_CA: "saju2027-20" }).country, "US");
  assert.equal(marketFor("GB", { AMAZON_TAG_US: "other-20", AMAZON_TAG_GB: "OTHER-20" }).country, "US");
});

test("product links report why they were rejected", () => {
  const { checkProductLink } = load("src/utils/affiliateLink");
  const us = marketFor("US", {});
  const asin = "TESTASIN00"; // Fixture only. Never rendered or requested.
  const good = "https://www.amazon.com/Item-Name/dp/" + asin + "?tag=saju2027-20&linkCode=ll1";
  assert.deepEqual(checkProductLink(good, us), { ok: true, href: good });
  const rejected = {
    "not-a-url": ["", "REPLACE_WITH_SITESTRIPE_URL", "www.amazon.com/dp/" + asin],
    "short-link": ["https://amzn.to/abc123", "https://a.co/d/abc123"],
    "wrong-store": ["https://www.amazon.ca/dp/" + asin + "?tag=saju2027-20", "https://amazon.com.example.org/dp/" + asin + "?tag=saju2027-20",
      "http://www.amazon.com/dp/" + asin + "?tag=saju2027-20", "https://user:x@www.amazon.com/dp/" + asin + "?tag=saju2027-20", "javascript:alert(1)"],
    "not-a-product": ["https://www.amazon.com/s?k=pen&tag=saju2027-20", "https://www.amazon.com/dp/SHORT?tag=saju2027-20"],
    "wrong-tag": ["https://www.amazon.com/dp/" + asin, "https://www.amazon.com/dp/" + asin + "?tag=someone-20",
      "https://www.amazon.com/dp/" + asin + "?tag=saju2027-20&tag=someone-20"],
  };
  for (const [reason, links] of Object.entries(rejected)) for (const link of links) {
    assert.deepEqual(checkProductLink(link, us), { ok: false, reason }, link);
  }
});
test("links stay ordinary HTTPS anchors that work without the Amazon app", () => {
  const { paidLink } = load("src/utils/affiliateLink");
  assert.deepEqual(paidLink, { target: "_blank", rel: "nofollow sponsored noopener" });
  for (const country of ["US", "CA", "GB"]) assert.match(productSearch(marketFor(country, local), "Pen"), /^https:\/\/www\.amazon\./);
  const files = fs.readdirSync("src", { recursive: true }).filter(f => /\.tsx?$/.test(f));
  for (const file of files) {
    const text = fs.readFileSync(path.join("src", file), "utf8");
    assert.doesNotMatch(text, /amzn:\/\/|com\.amazon\.mobile|intent:\/\/|linktw|urlgeni|geni\.us/i, file);
  }
});
test("the required Associates sentence is used word for word", () => {
  for (const file of ["src/components/AmazonRecommendationSection.tsx", "src/app/en/shop.tsx", "src/app/en/affiliate-disclosure/page.tsx"]) {
    assert.match(fs.readFileSync(file, "utf8"), /As an Amazon Associate I earn from qualifying purchases\./, file);
  }
});

function memory() {
  const map = new Map();
  return { getItem: k => map.get(k) ?? null, setItem: (k, v) => map.set(k, v), removeItem: k => map.delete(k) };
}
const answers = [0, 1, 2, 1, 0, 3];
test("a result can be restored after coming back from a store", () => {
  const { keepResult, readResult, forgetResult } = load("src/lib/result-return");
  const day = load("src/lib/saju").calculateIlju(1995, 4, 15);
  const box = memory();
  keepResult("money", day, answers, box, 1000);
  assert.deepEqual(readResult("money", box, 2000), { day, answers });
  assert.equal(readResult("love", box, 2000), null);
  assert.equal(readResult("money", box, 1000 + 31 * 60000), null);
  forgetResult(box);
  assert.equal(readResult("money", box, 2000), null);
  for (const broken of ["{", "[]", "null", JSON.stringify({ quiz: "money", at: 1000, day: {}, answers }),
    JSON.stringify({ quiz: "money", at: 1000, day, answers: ["x"] })]) {
    box.setItem("saju.last-result.v1", broken);
    assert.equal(readResult("money", box, 2000), null);
  }
});
test("blocked storage never breaks a quiz", () => {
  const { keepResult, readResult, forgetResult } = load("src/lib/result-return");
  const blocked = { getItem() { throw Error(); }, setItem() { throw Error(); }, removeItem() { throw Error(); } };
  keepResult("money", {}, [], blocked);
  assert.equal(readResult("money", blocked), null);
  forgetResult(blocked);
});
test("the birth date is read back in words", () => {
  const { readDate } = load("src/components/DateEcho");
  assert.equal(readDate("1995-07-15"), "July 15, 1995");
  assert.equal(readDate("1995-07"), "");
  assert.match(readDate("0715-19-95"), /year first/);
  assert.match(readDate("1995-13-40"), /year first/);
  assert.equal(readDate("2001-02-29"), "Check the month and day.");
  assert.equal(readDate("2001-02-29", true), "February 29, 2001 (lunar)");
});
test("Daily sends test_start once per attempt", () => {
  const text = fs.readFileSync("src/components/Daily.tsx", "utf8");
  assert.equal(text.split('event("test_start")').length, 2);
  assert.match(text, /if\(started\.current\)return/);
});
if (failed) process.exitCode = 1;

// Optional: PILOT_ORIGIN=http://127.0.0.1:3853 checks the rendered pages people share.
async function shared(origin) {
  assert.match(origin, /^http:\/\/(localhost|127\.0\.0\.1):\d+$/);
  const { menu } = load("src/app/en/quizzes");
  const { englishOnly } = load("src/lib/pilot");
  const routes = ["", "gift", "affiliate-disclosure", "daily", "duo", ...Object.keys(menu)];
  await Promise.all(routes.map(async id => {
    const route = "/en" + (id && "/" + id);
    const html = await (await fetch(origin + route, { headers: { "accept-language": "en-US" } })).text();
    const canonical = "https://www.saju2027.com" + route;
    assert.ok(html.includes('rel="canonical" href="' + canonical + '"'), route + " canonical");
    assert.match(html, /<meta name="description" content="[^"]{20,}/, route + " description");
    assert.ok(html.includes('property="og:image" content="https://www.saju2027.com/og-image-en.jpg"'), route + " og:image");
    assert.ok(html.includes('name="twitter:card" content="summary_large_image"'), route + " card");
    if (englishOnly.includes(id)) assert.ok(!html.includes('hrefLang="ko"'), route + " has no Korean page");
  }));
  const image = await fetch(origin + "/og-image-en.jpg");
  assert.equal(image.headers.get("content-type"), "image/jpeg");
  assert.ok((await image.arrayBuffer()).byteLength < 300000);
  console.log("PASS " + routes.length + " English share previews and canonical URLs");
}
if (process.env.PILOT_ORIGIN) shared(process.env.PILOT_ORIGIN).catch(error => { console.error("FAIL " + error.message); process.exitCode = 1; });
