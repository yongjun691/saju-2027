// Offline regression checks. No third-party requests or calendar changes.
const fs=require("node:fs");
const assert=require("node:assert/strict");
const ts=require("typescript");
function read(f){return fs.readFileSync(f,"utf8");}
function load(path){
  const {outputText}=ts.transpileModule(read(path),{
    compilerOptions:{target:ts.ScriptTarget.ES2022,module:ts.ModuleKind.CommonJS}
  });
  const out={};
  new Function("exports",outputText)(out);
  return out;
}
const {calendarText,googleCalendarLink,visitDays}=load("src/lib/daily-visit.ts");
const {storyLink,storySize,animalFile,wrapLines}=load("src/lib/story.ts");
const now=Date.UTC(2026,11,31)/86400000;
assert.equal(visitDays(null,now),null);
assert.equal(visitDays("not JSON",now),null);
assert.deepEqual(visitDays(JSON.stringify([now+1,now-8,now-7,now-6,"bad",now,now,now-3]),now),[now-6,now-3,now]);
assert.deepEqual(visitDays(JSON.stringify(Array.from({length:10},(_,i)=>now-i)),now).length,7);
assert.deepEqual(storySize,[1080,1920]);
const origin="https://www.saju2027.com";
for(const en of [false,true]){
  const text=calendarText(now,en,origin,new Date("2026-12-31T23:50:00Z"));
  const unfolded=text.replaceAll("\r\n ","");
  assert.ok(unfolded.includes("DTSTART:20270101T090000\r\n"));
  assert.ok(unfolded.includes("DTEND:20270101T090500\r\n"));
  assert.ok(unfolded.includes("RRULE:FREQ=DAILY;COUNT=7"));
  assert.match(unfolded,/BEGIN:VALARM\r\nTRIGGER:PT0M/);
  assert.ok(unfolded.includes(origin+(en?"/en":"")+"/daily?lang="+(en?"en":"ko")));
  assert.ok(text.split("\r\n").every(l=>Buffer.byteLength(l)<=75));
  assert.doesNotMatch(text,/birth|profile|pillar|email|20000229/i);
  const card={quiz:"saju-2027",en,title:"test",body:"Do not include this text",branch:"자"};
  const url=new URL(storyLink(card,origin));
  assert.equal(url.pathname,(en?"/en":"")+"/saju-2027");
  assert.deepEqual([...url.searchParams.keys()],["utm_source","utm_medium","utm_campaign"]);
  assert.equal(url.searchParams.get("utm_source"),"instagram");
}
for(const en of [false,true]){
  const g=new URL(googleCalendarLink(now,en,origin));
  assert.equal(g.searchParams.get("dates"),"20270101T090000/20270101T090500");
  assert.equal(g.searchParams.get("recur"),"RRULE:FREQ=DAILY;COUNT=7");
  assert.ok(g.searchParams.get("details").startsWith(origin+(en?"/en":"")+"/daily?"));
}
assert.ok(calendarText(Date.UTC(2028,1,28)/86400000,true,origin).includes("DTSTART:20280229T090000"));
for(const [i,b] of Array.from("子丑寅卯辰巳午未申酉戌亥").entries()){
  const animal=animalFile({branch:b});
  assert.equal(animalFile({branch:"자축인묘진사오미신유술해"[i]}),animal);
  assert.ok(fs.statSync("public/images/animals/"+animal+".webp").size>100);
}
for(const sample of ["나에게 잘 맞는 행운의 물건 찾기","A very long result for a very small phone","longwordwithoutspaces","치킨🐔과 여행"]){
  const lines=wrapLines(sample,6,s=>[...s].length);
  assert.equal(lines.join("").replaceAll(" ",""),sample.replaceAll(" ",""));
  assert.ok(lines.every(line=>[...line].length<=6));
}
assert.deepEqual(wrapLines("2027년의 주인공, 붉은 양",14,s=>s.length),["2027년의 주인공,","붉은 양"]);
assert.deepEqual(wrapLines("Your Year of the Red Sheep",23,s=>s.length),["Your Year of","the Red Sheep"]);
let count=0;
for(const dir of fs.readdirSync("src/app")){
  const path="src/app/"+dir+"/page.tsx";
  if(!fs.existsSync(path))continue;
  const page=read(path);
  if(!page.includes("<TestFooter")) continue;
  const props=page.match(/<StoryCard\b[\s\S]*?\/>/g);
  assert.equal(props?.length,1,dir);
  assert.doesNotMatch(props[0],/birthDate|name\.trim|mateDate|calendarType|inviterIlju/);
  assert.ok(page.includes('onClick={handleDownloadCard}'));
  ++count;
}
assert.equal(count,48);
for(const f of ["app/en/screen","app/en/solo","app/en/mbti/mbti","app/en/joseon-me/joseon","app/en/korea-match/korea-match","app/en/gift/page","app/gift/page","components/Duo","components/Daily"]){
  assert.ok(read("src/"+f+".tsx").includes("<StoryCard"),f);
}
console.log("PASS bilingual Story card coverage, text wrapping, all 12 animals, clean links, time boundaries, opt-in records and reminder files.");
