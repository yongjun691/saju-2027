// Offline checks for the product sheet and the listings it publishes.
const assert = require("node:assert/strict");
const fs = require("node:fs");
const load = require("./load-ts.cjs");
const { parse, format, columns, review, publish, buildRows } = require("./amazon-catalog.cjs");
const { byElement, byZodiac, shared } = load("src/data/amazonProducts");
const { published } = load("src/data/amazonListings");
const products = [...Object.values(byElement).flat(), ...Object.values(byZodiac), ...shared];

const tricky = [{ a: 'say "hi", ok', b: "line\nbreak" }, { a: "", b: "한글" }];
assert.deepEqual(parse(format(tricky, ["a", "b"])), tricky);
assert.throws(() => parse(Buffer.from([0x61, 0xb0, 0xa1])), /UTF-8/);

const sheet = parse(fs.readFileSync("catalog/amazon-products.csv"));
assert.deepEqual(Object.keys(sheet[0]), columns);
assert.equal(products.length, 30);
assert.equal(sheet.length, 90);
for (const country of ["US", "CA", "GB"]) {
  const rows = sheet.filter(row => row.country === country);
  assert.deepEqual(new Set(rows.map(r => r.product_id)), new Set(products.map(p => p.id)));
  assert.deepEqual(rows.map(r => +r.priority).sort((a, b) => a - b), products.map((_, i) => i + 1));
}
for (const row of sheet) for (const key of ["target", "title", "search_keyword", "reason"]) assert.ok(row[key], row.product_id + " " + key);
assert.deepEqual(review(sheet, {}).errors, []);

const env = { AMAZON_TAG_GB: "unit-gb-21" };
const link = "https://www.amazon.com/dp/TESTASIN00?tag=saju2027-20"; // Fixture only.
const ready = { sitestripe_url: link, criteria_checked: "yes", checked_on: "2026-12-28", status: "verified" };
const edit = (country, change) => buildRows().map(r => r.country === country && r.product_id === "metal-pen" ? { ...r, ...change } : r);
const errors = (country, change) => review(edit(country, change), env).errors.join(" ");
assert.equal(errors("US", ready), "");
assert.match(errors("US", { ...ready, sitestripe_url: "https://amzn.to/x" }), /short-link/);
assert.match(errors("US", { ...ready, sitestripe_url: link.replace("saju2027", "other") }), /wrong-tag/);
assert.match(errors("US", { ...ready, criteria_checked: "" }), /criteria_checked/);
// The owner may approve a pick without the full checklist, and the sheet says so.
assert.equal(errors("US", { ...ready, criteria_checked: "owner-approved" }), "");
assert.match(errors("US", { ...ready, criteria_checked: "no" }), /criteria_checked/);
assert.match(errors("US", { ...ready, checked_on: "yesterday" }), /checked_on/);
assert.match(errors("US", { ...ready, image_path: "https://m.media-amazon.com/x.jpg" }), /image_path/);
assert.match(errors("US", { status: "done" }), /status/);
assert.match(errors("CA", ready), /AMAZON_TAG_CA/);
assert.match(errors("GB", ready), /wrong-store/);
assert.match(errors("GB", { ...ready, sitestripe_url: "https://www.amazon.co.uk/dp/TESTASIN00?tag=unit-gb-21" }), /^$/);
assert.match(review(buildRows().slice(1), env).errors.join(" "), /missing/);
assert.match(review([...buildRows(), buildRows()[0]], env).errors.join(" "), /duplicate/);

// A draft link is kept in the sheet and never reaches the site.
assert.deepEqual(publish(edit("US", { sitestripe_url: link, status: "draft" }), env), {});
assert.deepEqual(publish(edit("US", ready), env),
  { "metal-pen": { US: { siteStripeUrl: link, imageUrl: "REPLACE_WITH_LICENSED_IMAGE_URL", status: "verified" } } });
assert.throws(() => publish(edit("US", { ...ready, sitestripe_url: "x" }), env), /not-a-url/);
// The committed listings must match the committed sheet.
assert.deepEqual(published, publish(sheet, process.env));
console.log("PASS 30 products in 3 stores, sheet format, link and criteria gates, drafts stay private");
