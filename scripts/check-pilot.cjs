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
const {relatedIds}=load("src/lib/related");
const {reading,questions,menu}=load("src/app/en/quizzes");
const {guardian,details}=load("src/app/en/guardian");
const {preferredLocale,countryOf,koreanOnly,englishOnly,isPilot}=load("src/lib/pilot");
const {proxy}=load("src/proxy");
const {NextRequest}=require("next/server");

const origin=process.env.PILOT_ORIGIN || "http://127.0.0.1:3847";
assert.ok(/^http:\/\/(?:127\.0\.0\.1|localhost):\d+$/.test(origin));
const headers=(country,locale="en-US")=>new Headers({"x-vercel-ip-country":country,"accept-language":locale});
assert.equal(preferredLocale(headers("KR")),"en");
assert.equal(preferredLocale(headers("US","ko-KR")),"ko");
assert.equal(preferredLocale(headers("US","en;q=0.3, ko-KR;q=0.9")),"ko");
assert.equal(preferredLocale(headers("KR","fr-FR,ko;q=0.8")),"en");
assert.equal(preferredLocale(headers("KR","ko;q=0,en;q=0.6")),"en");
assert.equal(preferredLocale(headers("US","ko,en")),"ko");
assert.equal(preferredLocale(headers("KR","ko"),"en"),"en");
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
const sample=calculateIlju(1995,4,15);
const quizIds=Object.keys(questions).filter(id=>questions[id].length===6);
const allIds=Object.keys(menu);
for(const id of [...allIds, "gift"]) {
  const next=relatedIds(id,allIds);
  assert.equal(new Set(next).size,3,id);
  assert.ok(next.every(target=>target!==id && menu[target]),id);
  const korean=allIds.filter(i=>!englishOnly.includes(i));
  const ko=relatedIds(id,korean);
  assert.ok(ko.length===3 && ko.every(target=>target!==id && korean.includes(target)),id);
}
const animals=new Set();
for(let year=1990;year<2002;year++) {
  const z=reading("zodiac",calculateIlju(year,7,1),[]);
  assert.ok(z.story && z.lines.length===3 && fs.existsSync("public/images/animals/"+z.animal+".webp"));
  animals.add(z.animal);
}
assert.equal(animals.size,12);
assert.equal(reading("zodiac",calculateIlju(2024,2,9),[]).animal,"rabbit");
assert.equal(reading("zodiac",calculateIlju(2024,2,10),[]).animal,"dragon");
assert.equal(reading("zodiac",calculateIlju(2024,1,1,"lunar"),[]).animal,"dragon");
const seasons=new Set();
for (let i=0;i<64;i++){
  const picks=questions.soulmate.map((q,k)=>q[1+((i >> (2*k))%4)][1]);
  const result=reading("soulmate",sample,picks);
  assert.ok(result.title.endsWith("2027") && result.lines.length===4);
  seasons.add(result.title);
}
assert.equal(seasons.size,4);
console.log("PASS all zodiac animals, Lunar New Year boundary, 64 soulmate paths and recommendations");
const koreanIds = [...fs.readFileSync("src/app/page.tsx","utf8").matchAll(/"id":\s*"([a-z0-9-]+)"/g)].map(m=>m[1]);
assert.ok(koreanIds.length>=55);
for (const id of koreanIds) assert.ok(menu[id], "No English copy for "+id);
assert.equal(quizIds.length,44);
let patterns=0;
for(const quiz of quizIds){
  const qs=questions[quiz];
  assert.equal(qs.length,6,quiz);
  const width=qs[0].length-1;
  for (const q of qs) assert.ok(q.length-1===width && q.slice(1).every(x=>typeof x[0]==="string" && x[0] && Number.isInteger(x[1]) && x[1]>=0),quiz);
  const titles=new Set();
  for(let mask=0;mask<width**6;mask++){
    let m=mask;
    const answers=qs.map(q=>{const v=q[1+(m%width)][1]; m=Math.floor(m/width); return v;});
    const r=reading(quiz,sample,answers);
    assert.ok(r.title && r.item && r.story && r.lines.length>=3,quiz);
    assert.equal(r.labels.length,r.scores.length,quiz);
    for(const score of r.scores) if(typeof score==="number") assert.ok(score>=1 && score<=99,quiz+" "+score);
    titles.add(r.title);
    patterns++;
  }
  assert.ok(titles.size>=3,quiz);
}
for(let i=1;i<=60;i++){
  const d=new Date(Date.UTC(1998,0,i));
  const s=calculateIlju(1998,d.getUTCMonth()+1,d.getUTCDate());
  for(const quiz of quizIds){
    const r=reading(quiz,s,questions[quiz].map(q=>q[1][1]));
    assert.ok(r.title && r.item,quiz+" "+s.ilju);
  }
}
const checks=[
  ["/","US",null,null,"ko-KR"],["/","KR","/en",null,"en-GB"],
  ["/","KR","/en",null,"pt-BR,ko;q=0.8"],
  ["/en?lang=auto","US","/","saju_lang=en","ko-KR"],
  ["/en/soulmate?lang=ko","US","/"],["/en/zodiac","KR",null],
  ["/?from=abc&utm_source=post","US","/en/saju-2027?from=abc&utm_source=post"],
  ["/en/ideal-love?lang=ko&utm_source=fb","GB","/ideal-love?utm_source=fb"],
  ["/","KR",null],["/","US","/en"],["/en","KR","/"],["/en","GB",null],
  ["/pastlife?utm_source=threads","FR","/en/pastlife?utm_source=threads"],
  ["/flirting","CA","/en/flirting"],["/gift","GB","/en/gift"],
  ["/saju-2027?name=sample&utm_campaign=one","US","/en/saju-2027?utm_campaign=one"],
  ["/saju-2027","KR",null],["/unknown","US",null],
  ["/love","US","/en/love"],["/en/korea-match","KR",null],["/ilju","US","/en?original=%2Filju"],["/secret-keeper","KR",null],["/en?lang=ko","US","/"],
  ["/?lang=en","KR","/en"],["/flirting?lang=auto","US","/en/flirting"],
  ["/","US",null,"saju_lang=ko"],["/","KR","/en","saju_lang=en"]
];
for(const id of ["study","roommate","clutter","spouse","zombie"]){
  checks.push(["/"+id,"US","/en/"+id],["/en/"+id,"KR","/"+id],["/en/"+id,"US",null]);
}
for(const name of fs.readdirSync("src/app")){
  if(!["api","en"].includes(name)&&fs.existsSync("src/app/"+name+"/page.tsx")){
    assert.ok(koreanOnly.includes(name)||englishOnly.includes(name)||isPilot("/"+name),name);
  }
}
function verify(h,target,route) {
  const location=h.get("location");
  const dest=location ? new URL(location,origin):null;
  assert.equal(dest?dest.pathname+dest.search:null,target,route);
  if(target)assert.match(h.get("cache-control"),/no-store/);
}
for(const [route,country,target,cookie,locale] of checks){
  const h=headers(country,locale ?? (country==="KR" ? "ko-KR" : "en-US"));
  if(cookie)h.set("cookie",cookie);
  const res=proxy(new NextRequest(origin+route,{headers:h}));
  verify(res.headers,target,route);
  if(route.includes("lang="))assert.match(res.headers.get("set-cookie"),/saju_lang=/);
}
console.log("PASS 60 guardian cards, "+patterns+" answer patterns across "+quizIds.length+" quizzes, URL mapping, cookie, UTM and affiliate cases.");
async function smoke() {
  for(const [route,country,target,cookie,locale] of checks){
    const h=headers(country,locale ?? (country==="KR" ? "ko-KR" : "en-US"));
    if(cookie)h.set("cookie",cookie);
    const r=await fetch(origin+route,{headers:h, redirect:"manual"});
    verify(r.headers,target,route);
    assert.equal(r.status,target?307:route==="/unknown"?404:200,route);
    await r.text();
  }
  for(const path of ["/en","/en/gift",...allIds.map(id=>"/en/"+id)]){
    const response=await fetch(origin+path,{headers:headers("US"),redirect:"manual"});
    assert.equal(response.status,200,path);
    const html=await response.text();
    assert.ok(html.includes("K-Saju.zip") && !html.includes("gift-link.kakao.com") && !html.includes("link.coupang.com"),path);
  }
  for(const country of ["KR","US"]){
    const r=await fetch(origin+"/korea-match",{headers:headers(country),redirect:"manual"});
    assert.equal(r.status,307,"korea-match "+country);
    assert.equal(new URL(r.headers.get("location"),origin).pathname,"/en/korea-match");
  }
  const market=await (await fetch(origin+"/api/market",{headers:headers("KR")})).json();
  assert.equal(market.market,null);
  for (const country of ["US","GB","CA","JP","FR","XX",""]) {
    const r=await fetch(origin+"/api/market",{headers:headers(country)});
    assert.match(r.headers.get("cache-control"), /no-store/);
    const payload=await r.json();
    assert.deepEqual(payload.market,marketFor(countryOf(headers(country)),process.env),country);
  }
  console.log("PASS local HTTP redirects, "+(allIds.length+2)+" English routes, Amazon markets and KR exclusion.");
}
if(process.env.PILOT_ORIGIN)smoke().catch(e=>{console.error(e);process.exitCode=1;});
