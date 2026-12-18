// Run from repository root with Node 22+ after npm ci.
// Optionally set PILOT_ORIGIN to your local next start instance.
const assert = require("node:assert/strict");
const ts = require("typescript");
const fs = require("node:fs");
const path = require("node:path");
const { createRequire } = require("node:module");

const store = new Map();
function load(name) {
  const file = path.resolve(name+".ts");
  if (store.has(file)) return store.get(file);
  const local = createRequire(file);
  const exports = {};
  store.set(file,exports);
  const js = ts.transpileModule(fs.readFileSync(file, "utf8"), {
    compilerOptions:{target:ts.ScriptTarget.ES2020, module:ts.ModuleKind.CommonJS,esModuleInterop:true},
  }).outputText;
  const resolver = dep=>dep.startsWith("@/")?load("src/"+dep.slice(2)):
    dep.startsWith(".")?load(path.resolve(path.dirname(file),dep)):local(dep);
  new Function("require","exports",js)(resolver,exports);
  return exports;
}
const {calculateIlju,calculateCompatibility} = load("src/lib/saju");
const {ILJU_DB}=load("src/data/iljuData");
const {marketFor,productSearch}=load("src/lib/amazon");
const {reading,questions}=load("src/app/en/quizzes");
const {guardian,details}=load("src/app/en/guardian");
const {preferredLocale,countryOf,koreanOnly,isPilot}=load("src/lib/pilot");
const {proxy}=load("src/proxy");
const {NextRequest}=require("next/server");

const origin=process.env.PILOT_ORIGIN || "http://127.0.0.1:3847";
assert.ok(/^http:\/\/(?:127\.0\.0\.1|localhost):\d+$/.test(origin));
const headers=(country,locale="en-US")=>new Headers({"x-vercel-ip-country":country,"accept-language":locale});
assert.equal(preferredLocale(headers("KR")),"ko");
assert.equal(preferredLocale(headers("US","ko-KR")),"en");
assert.equal(countryOf(headers("ZZ")),"");
assert.equal(preferredLocale(headers("","ko")),"ko");
assert.equal(preferredLocale(headers("")),"en");
assert.equal(preferredLocale(headers("GB"),"ko"),"ko");
const env={AMAZON_TAG_US:"test-only-20", AMAZON_TAG_GB:"unit-only-21"};
assert.equal(marketFor("KR",env),null);
assert.equal(marketFor("",env),null);
const amazonUS={country:"US",host:"www.amazon.com",tag:"saju2027-20"};
for (const country of ["US","GB","CA","AU","JP","FR"]) {
  assert.deepEqual(marketFor(country,{}),amazonUS);
  const url=new URL(productSearch(marketFor(country,{}),"Journal & pen"));
  assert.equal(url.origin,"https://www.amazon.com");
  assert.equal(url.pathname,"/s");
  assert.equal(url.searchParams.get("k"),"Journal & pen");
  assert.deepEqual(url.searchParams.getAll("tag"),["saju2027-20"]);
}
assert.equal(marketFor("CA",{AMAZON_TAG_US:""}),null);
assert.equal(marketFor("KR",{}),null);
assert.equal(marketFor("",{}),null);
assert.equal(marketFor("US",env).tag,"test-only-20");
assert.equal(marketFor("CA",{AMAZON_TAG_CA:"canada-test-20"}).host,"www.amazon.ca");
assert.equal(marketFor("US",{AMAZON_TAG_US:"<bad>"}),null);
assert.equal(marketFor("GB",env).host,"www.amazon.co.uk");
assert.equal(marketFor("AU",env).host,"www.amazon.com");
const search=new URL(productSearch(marketFor("GB",env),"A & B"));
assert.equal(search.searchParams.get("k"),"A & B");
assert.equal(search.searchParams.get("tag"),"unit-only-21");
assert.equal(guardian("__proto__"),undefined);
assert.equal(calculateIlju(2023,2,29),null);
assert.equal(calculateIlju(1995,4,15).ilju,"병자");
const seen=new Set();
for(let i=1;i<=60;i++){
  const d=new Date(Date.UTC(1998,0,i));
  const s=calculateIlju(1998,d.getUTCMonth()+1,d.getUTCDate());
  seen.add(s.ilju);
  const original=ILJU_DB[s.ilju];
  const g=details(s);
  assert.ok(g.title && g.item && g.friends && g.opposite,s.ilju);
  assert.deepEqual(g.scores,[original.scores.wealth,original.scores.love,original.scores.career]);
  assert.ok(fs.existsSync("public/images/animals/"+g.animal+".webp"));
  assert.ok(calculateCompatibility("병자",s.ilju).score>=52);
}
assert.equal(seen.size,60);
for(const quiz of ["pastlife","flirting"]){
  assert.equal(questions[quiz].length,6);
  const titles=new Set();
  for (const q of questions[quiz]) assert.deepEqual(q.slice(1).map(x=>x[1]).sort(),[0,1,2,3]);
  for(let mask=0;mask<4096;mask++){
    const answers=questions[quiz].map((q,i)=>q[1+((mask>>(2*i))&3)][1]);
    const r=reading(quiz,{ilju:"병자",jiji:"자",element:"화"},answers);
    assert.ok(r.title && r.item && r.scores.every(score=>score>0 && score<100));
    titles.add(r.title);
  }
  assert.equal(titles.size,4);
}
const checks=[
  ["/","KR",null],["/","US","/en"],["/en","KR","/"],["/en","GB",null],
  ["/pastlife?utm_source=threads","FR","/en/pastlife?utm_source=threads"],
  ["/flirting","CA","/en/flirting"],["/gift","GB","/en/gift"],
  ["/saju-2027?name=sample&utm_campaign=one","US","/en/saju-2027?utm_campaign=one"],
  ["/saju-2027","KR",null],["/unknown","US",null],
  ["/love","US","/en?original=%2Flove"],["/en?lang=ko","US","/"],
  ["/?lang=en","KR","/en"],["/flirting?lang=auto","US","/en/flirting"],
  ["/","US",null,"saju_lang=ko"],["/","KR","/en","saju_lang=en"]
];
for(const name of fs.readdirSync("src/app")){
  if(!["api","en"].includes(name)&&fs.existsSync("src/app/"+name+"/page.tsx")){
    assert.ok(koreanOnly.includes(name)||isPilot("/"+name),name);
  }
}
function verify(h,target,route) {
  const location=h.get("location");
  const dest=location ? new URL(location,origin):null;
  assert.equal(dest?dest.pathname+dest.search:null,target,route);
  if(target)assert.match(h.get("cache-control"),/no-store/);
}
for(const [route,country,target,cookie] of checks){
  const h=headers(country);
  if(cookie)h.set("cookie",cookie);
  const res=proxy(new NextRequest(origin+route,{headers:h}));
  verify(res.headers,target,route);
  if(route.includes("lang="))assert.match(res.headers.get("set-cookie"),/saju_lang=/);
}
console.log("PASS 60 guardian cards, 8192 quiz patterns, URL mapping, cookie, UTM and affiliate cases.");
async function smoke() {
  for(const [route,country,target,cookie] of checks){
    const h=headers(country);
    if(cookie)h.set("cookie",cookie);
    const r=await fetch(origin+route,{headers:h, redirect:"manual"});
    verify(r.headers,target,route);
    assert.equal(r.status,target?307:route==="/unknown"?404:200,route);
    await r.text();
  }
  for(const path of ["/en","/en/gift","/en/saju-2027","/en/flirting","/en/pastlife"]){
    const html=await(await fetch(origin+path,{headers:headers("US")})).text();
    assert.ok(html.includes("K-Saju.zip") && !html.includes("gift-link.kakao.com") && !html.includes("link.coupang.com"),path);
  }
  const market=await (await fetch(origin+"/api/market",{headers:headers("KR")})).json();
  assert.equal(market.market,null);
  for (const country of ["US","GB","CA","JP","FR","XX",""]) {
    const r=await fetch(origin+"/api/market",{headers:headers(country)});
    assert.match(r.headers.get("cache-control"), /no-store/);
    const payload=await r.json();
    assert.deepEqual(payload.market,marketFor(countryOf(headers(country)),process.env),country);
  }
  console.log("PASS local HTTP redirects, 5 English routes, Amazon markets and KR exclusion.");
}
if(process.env.PILOT_ORIGIN)smoke().catch(e=>{console.error(e);process.exitCode=1;});
