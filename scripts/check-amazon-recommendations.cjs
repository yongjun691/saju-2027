// Run from the repository root. Does not load Amazon or send analytics.
const assert = require("node:assert/strict");
const fs = require("node:fs");
const ts = require("typescript");
const React = require("react");
const { renderToStaticMarkup } = require("react-dom/server");

function load(path, imports = {}, globals = {}) {
  const { outputText } = ts.transpileModule(fs.readFileSync(path, "utf8"), {
    fileName: path, compilerOptions: { target: ts.ScriptTarget.ES2022,
      module: ts.ModuleKind.CommonJS, jsx: ts.JsxEmit.ReactJSX, esModuleInterop: true },
  });
  const out = {};
  new Function("exports", "require", ...Object.keys(globals), outputText)(
    out, key => imports[key] ?? require(key), ...Object.values(globals));
  return out;
}
const data = load("src/data/amazonProducts.ts", { "./amazonListings": load("src/data/amazonListings.ts") });
const imports = { "@/data/amazonProducts": data };
imports["@/utils/affiliateLink"] = load("src/utils/affiliateLink.ts");
const { giftSignals, visibleCounts } = load("src/lib/gift-signals.ts", imports);
const { marketFor, productSearch } = load("src/lib/amazon.ts");
const { verifiedPick } = load("src/lib/verified-pick.ts", imports);
const { calculateIlju } = load("src/lib/saju.ts");
const { pillars } = load("src/lib/fortune.ts");

assert.deepEqual(visibleCounts(["갑자년","병인월","경신일"]), [2,1,0,2,1]);
assert.deepEqual(giftSignals(["甲子","丙寅","庚申"]), giftSignals(["갑자년","병인월","경신일"]));
const multiple = giftSignals(["甲子","甲子","乙亥"]);
assert.deepEqual(multiple, { zodiac:"Rat", missingElement:"Metal", otherMissing:["Fire","Earth"], pillarCount:3 });
assert.equal(giftSignals(["甲子","丙寅","庚申","戊辰"]).missingElement, undefined);
assert.equal(giftSignals(["甲子","丙辰","庚申"]).missingElement, undefined);
for (const invalid of [[],["","","甲子"],["甲子","甲","丙辰"],["甲子","壬亥","丙辰"]]) {
  assert.deepEqual(giftSignals(invalid), {});
}
for (const year of [1997, 2000, 2001, 2026]) {
  for (let month=1; month<=12; month++) {
    const day=calculateIlju(year,month,15);
    const input=[day.yearGapja,day.monthGapja,day.dayGapja];
    assert.equal(visibleCounts(input).reduce((a,b)=>a+b),6);
    const timed=pillars(year+"-"+String(month).padStart(2,"0")+"-15","08:30");
    assert.equal(visibleCounts(timed).reduce((a,b)=>a+b),8);
  }
}
const market = marketFor("US", {});
const searchItems = ["Small plant", "Pen"];
const component = (validate=verifiedPick) => load("src/components/AmazonRecommendationSection.tsx", {
  ...imports, "@/lib/amazon": { productSearch }, "@/lib/verified-pick": {verifiedPick:validate},
  "next/image": props=>React.createElement("img",props),
  "./AmazonRecommendationSection.module.css": {},
}).AmazonRecommendationSection;
const Section = component();
function render(props, View=Section) {
  const html = renderToStaticMarkup(React.createElement(View, props));
  assert.equal((html.match(/<article/g)||[]).length,3);
  assert.doesNotMatch(html,/REPLACE_WITH_|\$\d|Buy Now|Order Here|Prime eligible|[0-9]★/i);
  for (const [link] of html.matchAll(/<a [^>]*>/g)) {
    if (link.includes('href="/en/')) {
      assert.doesNotMatch(link,/data-store=/);
      continue;
    }
    assert.match(link,/target="_blank"/);
    assert.match(link,/rel="nofollow sponsored noopener"/);
    assert.match(link,/data-item-id=/);
  }
  return html;
}
let runs=0;
for (const missingElement of [null,...data.elements]) {
  for (const zodiac of [null,...data.signs]) {
    const list=data.candidates(missingElement,zodiac);
    assert.equal(new Set(list.map(p=>p.id)).size,3);
    const html=render({missingElement,zodiac,market:null,searchItems});
    assert.doesNotMatch(html,/data-store=|Amazon|Prime|paid link/i);
    for (const item of list) assert.ok(html.includes(item.title));
    runs++;
  }
}
assert.equal(runs,78);
assert.equal(data.toZodiac("Goat"),"Sheep");
// Without a published listing, the general searches stay.
const fallback=render({...multiple,market,searchItems},component(()=>null));
assert.equal((fallback.match(/aria-pressed=/g)||[]).length,3);
assert.match(fallback,/data-element="Metal" data-zodiac="Rat"/);
assert.match(fallback,/As an Amazon Associate I earn from qualifying purchases\./);
assert.match(fallback,/Your birth hour could change that/);
assert.match(fallback,/data-item-id="search-primary"/);
assert.doesNotMatch(fallback,/Check Current Price on Amazon|See Reviews on Amazon/);
assert.ok(!render({ ...multiple,market:marketFor("KR",{}),searchItems }).includes("amazon_"));
for (const country of ["CA","GB"]) {
  const local=marketFor(country,{["AMAZON_TAG_"+country]:"unit-test-21"});
  assert.ok(render({...multiple,market:local,searchItems}).includes(local.host));
}
// Every published listing passes the link check, renders its own link and disappears without a store.
const all=[...Object.values(data.byElement).flat(),...Object.values(data.byZodiac),...data.shared];
for (const item of all.filter(p=>p.listings.US.status==="verified")) {
  const href=verifiedPick(item,market)?.href;
  assert.ok(href,item.id);
  assert.equal(verifiedPick(item,null),null);
  const element=data.elements.find(e=>data.byElement[e].includes(item));
  if (element && data.candidates(element,null).includes(item)) assert.ok(render({missingElement:element,market,searchItems}).includes('href="'+href+'"'),item.id);
}
const product=data.byElement.Wood[0];
for (const siteStripeUrl of [data.URL_SLOT,"javascript:void(0)","https://example.invalid",productSearch(market,"Pen")]) {
  const fake={...product,listings:{US:{siteStripeUrl,status:"verified",imageUrl:data.IMAGE_SLOT}}};
  assert.equal(verifiedPick(fake,market),null);
}
// Use local fragment targets only for the CTA rendering test.
const fixture=component(p=>p.id===product.id ? {href:"#fixture",image:null}:null);
const card=render({missingElement:"Wood",zodiac:"Goat",market,searchItems},fixture);
assert.match(card,/data-item-id="wood-planter"/);
assert.match(card,/See Reviews on Amazon/);
assert.doesNotMatch(card,/search-primary/);
assert.equal((card.match(/data-store=/g)||[]).length,1);
console.log("PASS 78 recommendation sets, 96 date inputs, multiple gaps, regional display, draft and CTA guards");

const events=[];
const {trackAffiliateClick,quizEvent}=load("src/lib/quiz-events.ts", {
  "@next/third-parties/google":{sendGAEvent:(...args)=>events.push(args)},
  "./consent":{readConsent:()=>({decided:true,analytics:true,ads:false}),subscribeConsent(){}},
},{window:{gtag(){}},process:{env:{NEXT_PUBLIC_GA_ID:"offline"}}});
let meta = { "data-store":"amazon_US","data-slot":"pick_1","data-item-id":product.id,
  "data-element":"Wood","data-zodiac":"Rat",href:"#fixture" };
const anchor = {matches:()=>true, isConnected:true, getAttribute:key=>meta[key]};
const doc={body:{},querySelectorAll:()=>[anchor],addEventListener(){},removeEventListener(){}};
class Observer { observe(){} unobserve(){} disconnect(){} }
const {observeAffiliates}=load("src/lib/affiliate-tracking.ts", {}, {
  document:doc,IntersectionObserver:Observer,MutationObserver:Observer,
});
const session=observeAffiliates((event,store,slot,fields)=>{
  const params={...fields,page_path:"/en/zodiac"};
  if (event==="affiliate_click") trackAffiliateClick("zodiac",store,slot,params);
  else quizEvent(event,"zodiac","en",store,undefined,slot,params);
});
session.click(anchor);
session.click(anchor);
assert.deepEqual(events.map(e=>e[1]),["affiliate_view","affiliate_click"]);
assert.deepEqual(events[1][2],{quiz_id:"zodiac",quiz_language:"en",store:"amazon_US",placement:"pick_1",
  item_id:"wood-planter",element:"Wood",zodiac:"Rat",page_path:"/en/zodiac"});
meta={...meta,"data-element":"Earth","data-item-id":"earth-mug"};
session.click(anchor);
assert.equal(events.length,4);
assert.equal(events[3][2].item_id,"earth-mug");
session.disconnect();
console.log("PASS GA4 fields, same-placement deduplication and a changed recommendation (offline)");
