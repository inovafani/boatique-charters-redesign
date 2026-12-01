// Run: node --test lib/yachts.test.ts   (Node 24 strips the types)
import assert from "node:assert/strict";
import { test } from "node:test";
import { YACHTS, filterYachts, fromPrice, sortYachts, yachtsIn } from "./yachts.ts";

test("destination filter matches yachtsIn and every yacht really sails there", () => {
  const r = filterYachts(YACHTS, { collection: "all", destination: "triton-bay", guests: 0 });
  assert.deepEqual(r, yachtsIn("triton-bay"));
  assert.ok(r.length > 0 && r.every((y) => y.regions.includes("triton-bay")));
});

test("collection + guests filters combine", () => {
  const r = filterYachts(YACHTS, { collection: "legend", destination: "all", guests: 16 });
  assert.ok(r.length > 0 && r.every((y) => y.collection === "legend" && y.guests >= 16));
});

test("price sorts keep rate-on-request yachts last", () => {
  const asc = sortYachts(YACHTS, "price-asc"), desc = sortYachts(YACHTS, "price-desc");
  assert.equal(fromPrice(asc.at(-1)!), null);
  assert.equal(fromPrice(desc.at(-1)!), null);
  const priced = asc.map(fromPrice).filter((p) => p !== null) as number[];
  assert.deepEqual(priced, [...priced].sort((a, b) => a - b));
});

test("slugs are unique", () => {
  assert.equal(new Set(YACHTS.map((y) => y.slug)).size, YACHTS.length);
});
