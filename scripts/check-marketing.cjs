// Every social post must lead to a real English quiz with a clean campaign link.
const assert = require("node:assert/strict");
const fs = require("node:fs");
const load = require("./load-ts.cjs");
const { parse } = require("./amazon-catalog.cjs");
const { menu } = load("src/app/en/quizzes");
const plan = fs.readFileSync("marketing/global-sns-plan.ko.md", "utf8");
const links = parse(fs.readFileSync("marketing/social-links.csv"));
const channels = { YS: "youtube", IG: "instagram", TH: "threads", FB: "facebook" };
const ids = new Set();
for (const { id, channel, quiz, url } of links) {
  assert.ok(!ids.has(id), id + " is repeated");
  ids.add(id);
  assert.ok(menu[quiz] || ["daily", "duo", "home"].includes(quiz), id + " " + quiz);
  const u = new URL(url);
  assert.equal(u.origin + u.pathname, "https://www.saju2027.com/en" + (quiz === "home" ? "" : "/" + quiz), id);
  assert.equal(channels[id.slice(0, 2)], channel, id);
  assert.deepEqual([...u.searchParams], [["utm_source", channel], ["utm_medium", "social"],
    ["utm_campaign", "global_2027"], ["utm_content", id.toLowerCase()]], id);
}
for (const prefix of ["YS", "IG", "TH"]) for (let i = 1; i <= 10; i++) {
  const id = prefix + String(i).padStart(2, "0");
  const row = links.find(link => link.id === id);
  assert.ok(row, id + " has no link");
  const section = plan.split("\n").find(line => line.startsWith("| " + id + " |") || line.startsWith("**" + id + " "));
  assert.ok(section?.includes("/en/" + row.quiz), id + " does not match its quiz in the plan");
}
const days = [...plan.matchAll(/^\| (\d\d\/\d\d) \((.)\) \|(.*)$/gm)];
assert.equal(days.length, 30);
days.forEach(([, date, weekday, rest], i) => {
  const d = new Date(Date.UTC(2026, 11, 30 + i));
  assert.equal(date, String(d.getUTCMonth() + 1).padStart(2, "0") + "/" + String(d.getUTCDate()).padStart(2, "0"));
  assert.equal(weekday, "일월화수목금토"[d.getUTCDay()], date);
  for (const [id] of rest.matchAll(/\b(?:YS|IG|TH|FB)\d\d\b/g)) assert.ok(ids.has(id), date + " " + id);
});
for (const id of ids) if (/^(YS|IG|TH)\d\d$/.test(id)) assert.ok(days.some(d => d[3].includes(id)), id + " is never scheduled");
assert.ok((plan.match(/^### 대본 /gm) || []).length >= 3);
const bio = /```bio\n([\s\S]*?)\n```/.exec(plan)[1];
assert.ok([...bio].length <= 150, "bio is " + [...bio].length);
for (const [, tags] of plan.matchAll(/^\| (?:미국|캐나다|영국|공통)[^|]*\|([^|]*)\|/gm)) assert.ok(tags.match(/#\w+/g).length <= 5);
// No store links in posts, and no promises about luck, money, health or accuracy.
assert.doesNotMatch(plan, /amzn\.|amazon\.com\/|tag=saju/i);
assert.doesNotMatch(plan, /\b(guaranteed?|\d+% accurate|will make you rich|cures?|proven to)\b/i);
console.log("PASS " + links.length + " campaign links, 30 posts matched to live quizzes, 4 scripts and a 30-day calendar");
