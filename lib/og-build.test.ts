import assert from "node:assert/strict";
import test from "node:test";
import config from "../next.config.ts";

test("Open Graph postmarks receive a valid UTC build day", () => {
  const day = config.env?.BUILD_DATE;
  assert.ok(day, "Missing BUILD_DATE would stamp DEV BUILD on /og");
  assert.equal(new Date(day + "T00:00:00Z").toISOString().slice(0, 10), day);
});
