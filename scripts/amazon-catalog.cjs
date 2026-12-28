// Manage Amazon listings from catalog/amazon-products.csv. Never contacts Amazon.
//   node scripts/amazon-catalog.cjs init      create the sheet (never overwrites one)
//   node scripts/amazon-catalog.cjs check     validate links, tracking IDs and checklists
//   node scripts/amazon-catalog.cjs publish   check, then write src/data/amazonListings.ts
const fs = require("node:fs");
const load = require("./load-ts.cjs");
const { byElement, byZodiac, shared, candidates, URL_SLOT, IMAGE_SLOT } = load("src/data/amazonProducts");
const { marketFor } = load("src/lib/amazon");
const { checkProductLink } = load("src/utils/affiliateLink");

const sheetPath = "catalog/amazon-products.csv";
const outputPath = "src/data/amazonListings.ts";
const countries = ["US", "CA", "GB"];
const columns = ["priority", "product_id", "target", "country", "title", "search_keyword", "reason",
  "sitestripe_url", "image_path", "criteria_checked", "checked_on", "status", "notes"];

// Search wording for the UK store: British spelling, metric sizes and local names.
const british = {
  "wood-planter": "10cm sage green ceramic plant pot drainage hole saucer",
  "earth-mug": "speckled stoneware mug sand beige 400ml large handle",
  "earth-coasters": "terracotta colour absorbent ceramic coasters cork backing set of 4",
  "metal-tray": "brushed stainless steel small rectangular desk tidy tray",
  "water-bottle": "navy blue insulated stainless steel water bottle leakproof 500ml",
  "gift-zodiac": "Chinese zodiac 12 animals individual keyring choose animal charm",
  "gift-frame": "6x4 natural oak photo frame portrait standing",
  "rat-planner": "undated weekly desk planner pad priorities tear off 52 sheets",
  "snake-ring": "adjustable minimalist snake wrap ring silver colour",
  "sheep-throw": "cream sherpa fleece throw blanket sofa 130 x 150 cm",
  "pig-board": "small acacia wood serving board handle cheese fruit 30cm",
};

function parse(input) {
  let text = input;
  if (typeof text !== "string") {
    try { text = new TextDecoder("utf-8", { fatal: true }).decode(input); }
    catch { throw new Error("The sheet is not UTF-8. In Excel choose Save As > CSV UTF-8."); }
  }
  const rows = [[""]];
  let quoted = false;
  text = text.replace(/^\uFEFF/, "");
  for (let i = 0; i < text.length; i++) {
    const c = text[i], row = rows.at(-1);
    if (quoted) {
      if (c !== '"') row[row.length - 1] += c;
      else if (text[i + 1] === '"') { row[row.length - 1] += c; i++; }
      else quoted = false;
    } else if (c === '"') quoted = true;
    else if (c === ",") row.push("");
    else if (c === "\n") rows.push([""]);
    else if (c !== "\r") row[row.length - 1] += c;
  }
  const [head, ...body] = rows.filter(row => row.length > 1 || row[0]);
  return body.map(row => Object.fromEntries(head.map((key, i) => [key, row[i] ?? ""])));
}
function format(rows, keys = columns) {
  const cell = value => /[",\r\n]/.test(value) ? '"' + String(value).replaceAll('"', '""') + '"' : String(value);
  return "\uFEFF" + [keys, ...rows.map(row => keys.map(key => row[key] ?? ""))].map(row => row.map(cell).join(",")).join("\r\n") + "\r\n";
}

// Rank by how often each card appears in results, using birth dates from 1980 to 2008.
function exposure() {
  const { calculateIlju } = load("src/lib/saju");
  const { giftSignals } = load("src/lib/gift-signals");
  const counts = new Map();
  for (let time = Date.UTC(1980, 0, 1); time < Date.UTC(2009, 0, 1); time += 3 * 86400000) {
    const d = new Date(time);
    const day = calculateIlju(d.getUTCFullYear(), d.getUTCMonth() + 1, d.getUTCDate());
    const { missingElement, zodiac } = giftSignals([day.yearGapja, day.monthGapja, day.dayGapja]);
    for (const p of candidates(missingElement, zodiac)) counts.set(p.id, (counts.get(p.id) ?? 0) + 1);
  }
  return counts;
}
let built;
function buildRows() {
  if (!built) {
    const seen = exposure();
    const items = [
      ...Object.entries(byElement).flatMap(([name, list]) => list.map(p => [p, "Element: " + name])),
      ...Object.entries(byZodiac).map(([name, p]) => [p, "Zodiac: " + name]),
      ...shared.map(p => [p, "Any result"]),
    ].sort(([a], [b]) => (seen.get(b.id) ?? 0) - (seen.get(a.id) ?? 0));
    built = countries.flatMap(country => items.map(([p, target], i) => ({
      priority: String(i + 1), product_id: p.id, target, country, title: p.title,
      search_keyword: country === "GB" ? british[p.id] ?? p.keyword : p.keyword, reason: p.reason,
      sitestripe_url: URL_SLOT, image_path: "", criteria_checked: "", checked_on: "", status: "draft", notes: "",
    })));
  }
  return built.map(row => ({ ...row }));
}

function review(rows, env) {
  const errors = [], keys = new Set(), verified = [];
  const known = new Set(buildRows().map(r => r.product_id + "/" + r.country));
  for (const row of rows) {
    const key = row.product_id + "/" + row.country;
    const fail = text => errors.push(key + ": " + text);
    if (!known.has(key)) { fail("unknown product or country"); continue; }
    if (keys.has(key)) fail("duplicate row");
    keys.add(key);
    if (row.status !== "draft" && row.status !== "verified") fail("status must be draft or verified");
    if (row.status !== "verified") continue;
    const market = marketFor(row.country, { ...env, AMAZON_LINK_MODE: "local" });
    if (market?.country !== row.country) { fail("set AMAZON_TAG_" + row.country + " to this store's own tracking ID first"); continue; }
    const link = checkProductLink(row.sitestripe_url, market);
    if (!link.ok) fail("sitestripe_url " + link.reason);
    if (!["yes", "owner-approved"].includes(row.criteria_checked.toLowerCase())) fail("criteria_checked must be yes or owner-approved");
    if (!/^20\d\d-\d\d-\d\d$/.test(row.checked_on)) fail("checked_on must be YYYY-MM-DD");
    if (row.image_path && !/^\/images\/(?:[\w-]+\/)*[\w-]+\.(?:webp|avif|png|jpe?g)$/i.test(row.image_path)) {
      fail("image_path must be a licensed file under /images/");
    }
    verified.push(row);
  }
  for (const key of known) if (!keys.has(key)) errors.push(key + ": missing row");
  return { errors, verified };
}
function publish(rows, env) {
  const { errors, verified } = review(rows, env);
  if (errors.length) throw new Error(errors.join("\n"));
  const out = {};
  for (const row of verified) (out[row.product_id] ??= {})[row.country] = {
    siteStripeUrl: row.sitestripe_url, imageUrl: row.image_path || IMAGE_SLOT, status: "verified",
  };
  return out;
}
module.exports = { parse, format, columns, review, publish, buildRows };

function main(command) {
  if (command === "init") {
    fs.writeFileSync(sheetPath, format(buildRows()), { flag: "wx" });
    console.log("Created " + sheetPath);
    return;
  }
  if (command !== "check" && command !== "publish") throw new Error("Use init, check or publish.");
  const rows = parse(fs.readFileSync(sheetPath));
  const listings = publish(rows, process.env);
  const count = Object.values(listings).reduce((n, item) => n + Object.keys(item).length, 0);
  if (command === "publish") {
    fs.writeFileSync(outputPath, 'import type { Listing, Market } from "./amazonProducts";\n\n' +
      "// Written by scripts/amazon-catalog.cjs from catalog/amazon-products.csv. Edit the sheet instead.\n" +
      "export const published: Readonly<Record<string, Partial<Record<Market, Listing>>>> = " +
      JSON.stringify(listings, null, 2) + ";\n");
  }
  console.log((command === "publish" ? "Published " : "Ready ") + count + " verified, " + (rows.length - count) + " draft");
}
if (require.main === module) {
  try { main(process.argv[2]); } catch (error) { console.error(error.message); process.exitCode = 1; }
}
