// Run from the project root. No network, credentials, live trackers or retailer clicks.
const fs = require("node:fs");
const assert = require("node:assert/strict");
const ts = require("typescript");
const read = file => fs.readFileSync(file, "utf8");
function load(file, imports = {}, globals = {}) {
  const { outputText } = ts.transpileModule(read(file), {fileName:file,
    compilerOptions: {target:ts.ScriptTarget.ES2022, module:ts.ModuleKind.CommonJS, jsx:ts.JsxEmit.ReactJSX}});
  const result = {};
  new Function("exports","require",...Object.keys(globals), outputText)(result,
    key => imports[key] ?? require(key), ...Object.values(globals));
  return result;
}

const {readBirthday} = load("src/components/useBirthDate.tsx", {"./BirthMemory.module.css":{}});
const sample = {date:"2000-02-29",lunar:false,leap:false};
assert.deepEqual(readBirthday(JSON.stringify({...sample,name:"not saved",time:"12:00"})),sample);
for (const text of [null,"", "{}", "{invalid", JSON.stringify({...sample,date:"2001-02-29"}),
                    JSON.stringify({...sample,leap:true})]) assert.equal(readBirthday(text),null);
const {nextTests} = load("src/lib/related.ts");
const korean = [...read("src/components/TestFooter.tsx").matchAll(/path: "\/([a-z0-9-]+)"/g)].map(m=>m[1]);
const {englishOnly} = load("src/lib/pilot.ts");
const ko = korean.filter(id=> !englishOnly.includes(id));
const en = [...new Set([...korean,...englishOnly])];
for (const available of [ko,en]) {
  for (const id of [...available,"duo","gift","daily"]) for (const element of "목화토금수") {
    const {ids} = nextTests(id,available,{element});
    assert.equal(ids.length,3);
    assert.equal(new Set(ids).size,3);
    assert.ok(ids.every(x=>x!==id && available.includes(x)));
  }
  for (const [i,expected] of ["money","ideal-love","helper"].entries()) {
    const annual=[75,76,77]; annual[i]=93;
    const result = nextTests("saju-2027",available,{annual},available===en);
    assert.equal(result.ids[0],expected);
    assert.ok(result.why.includes("93"));
  }
  assert.equal(nextTests("money",available,{profile:"yolo"}).ids[0],"spending");
  assert.equal(nextTests("money",available,{profile:3}).ids[0],"spending");
  assert.equal(nextTests("ideal-love",available,{profile:"warmth"}).ids[0],"spouse");
  assert.equal(nextTests("study",available,{profile:"cram"}).ids[0],"procrastination");
}
let count=0;
for (const id of ko) {
  const file="src/app/"+id+"/page.tsx";
  if (!fs.existsSync(file))continue;
  const src=read(file);
  if (!src.includes("<TestFooter"))continue;
  count++;
  assert.doesNotMatch(src,/AdLoading|setStep\("loading"\)/);
  for (const s of ["test_complete","result_view"])assert.equal(src.split('"'+s+'"').length,2,id+" "+s);
  if (id!=="mbti")for (const s of ["birth.commit()","{birth.controls}"])assert.equal(src.split(s).length,2,id+" "+s);
}
assert.equal(count,48);
assert.ok(!read("src/app/gift/page.tsx").includes("useBirthDate"));
for(const file of ["screen","solo","korea-match/korea-match","joseon-me/joseon","mbti/mbti"]) {
  const source=read("src/app/en/"+file+".tsx");
  assert.doesNotMatch(source,/setStep\("(reveal|loading)"\)|See my result/);
  if (file!=="mbti/mbti")assert.ok(source.includes("birth.commit()") && source.includes("{birth.controls}"));
}
console.log("PASS consent data, result flow, localized recommendations and exclusions");

const links=[], events=[], timers=new Map();
let notify,refresh,visibility,index=0;
const document={
  hidden:false,body:{},querySelectorAll:()=>links.filter(x=>x.isConnected),
  addEventListener:(_,fn)=>visibility=fn,removeEventListener:()=>visibility=null
};
const window={
  setTimeout(fn,ms){assert.equal(ms,1000);timers.set(++index,fn);return index;},
  clearTimeout(i){timers.delete(i);}
};
class IntersectionObserver {
  constructor(cb,opts){notify=cb;assert.equal(opts.threshold,0.5);}
  observe(){} unobserve(){} disconnect(){}
}
class MutationObserver { constructor(cb){refresh=cb;} observe(){} disconnect(){} }
const {observeAffiliates}=load("src/lib/affiliate-tracking.ts",{}, {document,window,IntersectionObserver,MutationObserver});
const session=observeAffiliates((...fields)=>events.push(fields));
const timer=()=>{for (const cb of [...timers.values()])cb();timers.clear();};
const make=(store)=>({tagName:"A",isConnected:true,href:"example",matches:()=>true,
  getAttribute(key){return {"data-store":store,"data-slot":"result",href:this.href}[key];}});
for (const store of ["amazon_US","coupang","kakao"]){
  const link=make(store);
  links.push(link);refresh();
  const intersect=ratio=>notify([{target:link,intersectionRatio:ratio}]);
  intersect(.49);timer();assert.equal(events.length,0);
  intersect(.5);intersect(.1);timer();assert.equal(events.length,0);
  intersect(1);document.hidden=true;visibility();timer();assert.equal(events.length,0);
  document.hidden=false;visibility();timer();intersect(1);timer();
  session.click(link);session.click(link);
  assert.deepEqual(events.splice(0),[["affiliate_view",store,"result"],["affiliate_click",store,"result"]]);
  link.href="replacement";refresh();session.click(link);
  assert.deepEqual(events.splice(0),[["affiliate_view",store,"result"],["affiliate_click",store,"result"]]);
  link.href="removed";refresh();intersect(1);link.isConnected=false;refresh();timer();
  assert.equal(events.length,0);
}
session.disconnect();
assert.equal(timers.size,0);
console.log("PASS Amazon, Coupang and Kakao exposure timers, hidden tabs, fast clicks, repeats and cleanup");
