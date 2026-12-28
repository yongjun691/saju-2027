// Uses the installed project dependencies. HTTP mode is optional and loopback only.
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const { createRequire } = require("node:module");
const React = require("react");
const { renderToStaticMarkup } = require("react-dom/server");
const ts = require("typescript");
const cache = new Map();
function load(base) {
  const filename = [base+".tsx",base+".ts"].find(fs.existsSync);
  if (!filename) throw new Error("Missing module " + base);
  if (cache.has(filename)) return cache.get(filename);
  const imports = createRequire(filename);
  const exports = {};
  cache.set(filename, exports);
  const compiled = ts.transpileModule(fs.readFileSync(filename,"utf8"),{
    fileName:filename, compilerOptions:{
      module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2022,jsx:ts.JsxEmit.ReactJSX,esModuleInterop:true,
    },
  });
  function resolve(key) {
    if (key.endsWith(".module.css")) return {};
    if (key==="next/image") return ({src,alt})=>React.createElement("img",{src,alt});
    if (key.startsWith("@/")) return load(path.resolve("src",key.slice(2)));
    if (key.startsWith(".")) return load(path.resolve(path.dirname(filename),key));
    return imports(key);
  }
  new Function("exports","require",compiled.outputText)(exports,resolve);
  return exports;
}
const src = key=>load(path.resolve("src",key));
const {collections,collectionFor} = src("app/en/gift/collections");
const {elements,signs,byZodiac} = src("data/amazonProducts");
const {giftArt} = src("app/en/gift/art");
const {GiftCards,AmazonRecommendationSection} = src("components/AmazonRecommendationSection");
const {GiftSearch} = src("app/en/shop");
const {marketFor} = src("lib/amazon");
const render = (view,props)=>renderToStaticMarkup(React.createElement(view,props));
const us = marketFor("US",{});
const kr = marketFor("KR",{});
assert.equal(kr,null);
assert.equal(new Set(collections.map(c=>c.key)).size,20);
assert.equal(new Set(collections.map(c=>c.note)).size,20);
assert.equal(new Set(collections.flatMap(c=>c.products.map(p=>p.id))).size,30);
assert.deepEqual(collections.filter(c=>c.element).map(c=>c.element),elements);
assert.deepEqual(collections.filter(c=>c.sign).map(c=>c.sign),signs);
assert.equal(collections.filter(c=>c.group==="budget").length,3);
for(const c of collections){
  assert.equal(collectionFor("#"+c.key),c);
  assert.equal(new Set(c.products.map(p=>p.id)).size,3);
  if(c.sign) assert.equal(c.products[0],byZodiac[c.sign]);
  for(const market of [kr,us]){
    const html=render(GiftCards,{products:c.products,element:c.element,sign:c.sign,market,placement:c.group,renderArt:giftArt});
    assert.equal((html.match(/<article/g)||[]).length,3);
    assert.doesNotMatch(html,/REPLACE_WITH_|\$\d|Buy Now|Prime eligible|[0-9]★/i);
    if(!market)assert.doesNotMatch(html,/amazon_|data-slot=|data-store=/);
    for(const p of c.products)assert.ok(html.includes(p.title));
  }
  if(c.group!=="budget"){
    const result=render(AmazonRecommendationSection,{zodiac:c.sign,missingElement:c.element,market:kr});
    assert.ok(result.includes('href="/en/gift#'+c.key+'"'));
  }
}
assert.equal(collectionFor("#zodiac-goat").sign,"Sheep");
assert.equal(collectionFor("#unknown").element,"Wood");
const picks=["Pocket notebook","Metal pen","Wooden organizer"];
assert.doesNotMatch(render(GiftSearch,{picks,market:kr}),/amazon_|<a |paid link/i);
for (const [country,vars] of [["US",{}],["GB",{AMAZON_TAG_GB:"unit-test-21"}],["CA",{AMAZON_TAG_CA:"unit-test-20"}]]) {
  const market=marketFor(country,vars);
  const html=render(GiftSearch,{picks,market});
  assert.match(html,/As an Amazon Associate, I earn from qualifying purchases\./);
  assert.ok(html.includes('href="/en/affiliate-disclosure"'));
  const links=[...html.matchAll(/<a [^>]*data-store=[^>]+>/g)];
  assert.equal(links.length,3);
  for (const [i,[link]] of links.entries()) {
    assert.match(link,/target="_blank" rel="nofollow sponsored noopener noreferrer"/);
    assert.ok(link.includes('data-store="amazon_'+country+'"'));
    const url=new URL(link.match(/href="([^"]+)"/)[1].replaceAll("&amp;","&"));
    assert.equal(url.host,market.host);
    assert.equal(url.searchParams.get("tag"),market.tag);
    assert.equal(url.searchParams.get("k"),picks[i]);
  }
}
const disclosure=render(src("app/en/affiliate-disclosure/page").default,{});
assert.match(disclosure,/As an Amazon Associate I earn from qualifying purchases\./);
assert.doesNotMatch(disclosure,/data-store=/);
for(const page of ["gift","contact","privacy"])assert.ok(disclosure.includes('href="/en/'+page+'"'));
const urls=src("app/sitemap").default().map(item=>item.url);
for(const slug of ["gift","affiliate-disclosure"]) {
  const canonical="https://www.saju2027.com/en/"+slug;
  assert.equal(urls.filter(url=>url===canonical).length,1);
  assert.equal(src("app/en/"+slug+(slug==="gift"?"/layout":"/page")).metadata.alternates.canonical,canonical);
}
console.log("PASS 20 gift collections, 30 unique items, 17 result links, regional searches, disclosures and canonical URLs");
async function smoke(origin){
  assert.ok(/^http:\/\/(localhost|127\.0\.0\.1):\d+$/.test(origin));
  for(const [slug,locale,status] of [["gift","en-US",200],["affiliate-disclosure","en-US",200],["affiliate-disclosure","ko-KR",200],["affiliate-disclosure?lang=ko","en-US",307]]){
    const r=await fetch(origin+"/en/"+slug,{headers:{"accept-language":locale},redirect:"manual"});
    assert.equal(r.status,status);
    if(status===307) {assert.equal(new URL(r.headers.get("location"),origin).pathname,"/");continue;}
    const html=await r.text();
    assert.ok(html.includes('href="/en/affiliate-disclosure"'));
    assert.doesNotMatch(html,/REPLACE_WITH_SITESTRIPE_URL|REPLACE_WITH_LICENSED_IMAGE_URL/);
    if(slug==="gift"){
      assert.ok(html.includes("Under $30") && html.includes("saju-bojagi.svg"));
      assert.equal((html.match(/role="tab"/g)||[]).length,3);
    } else assert.match(html,/As an Amazon Associate I earn from qualifying purchases\./);
  }
  console.log("PASS server-rendered hub, disclosures, language switching and footer");
}
if(process.env.PILOT_ORIGIN)smoke(process.env.PILOT_ORIGIN).catch(error=>{console.error(error);process.exitCode=1;});
