import test from "node:test";
import assert from "node:assert/strict";
import { examples, judgeLocally } from "../src/kitchen.ts";

test("heat increases with the stakes in both languages", () => {
  for (const scenarios of Object.values(examples)) {
    const scores = scenarios.map((scenario) => judgeLocally(scenario).score);
    assert.ok(scores.every((score, i) => i === 0 || score > scores[i - 1]));
  }
});
test("normalizes whitespace / case and makes repaired scenarios less severe", () => {
  const ordinary = judgeLocally("Missed the deadline");
  assert.deepEqual(ordinary, judgeLocally("  MISSED  the deadline "));
  assert.ok(judgeLocally("Missed the deadline but fixed it").score < ordinary.score);
});
test("produces a consistent bounded result for irregular input", () => {
  for (const scenario of ["", "🔥", "wrong public boss mistake deadline sorry", "X".repeat(900)]) {
    const result = judgeLocally(scenario);
    assert.ok(result.score >= 0 && result.score <= 100);
    assert.ok(["safe", "warm", "crispy", "charred"].includes(result.tier));
  }
});
