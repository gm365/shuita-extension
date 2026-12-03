import test from "node:test";
import assert from "node:assert/strict";
import { CACHE_TTL_MS, FORCE_COOLDOWN_MS } from "../src/lib/api.js";

test("price cache follows the hourly site build cadence", () => {
  assert.equal(CACHE_TTL_MS, 60 * 60 * 1000);
  assert.equal(FORCE_COOLDOWN_MS, 30 * 1000);
});
