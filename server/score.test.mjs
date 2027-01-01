import test from "node:test";
import assert from "node:assert/strict";
import {normalizeScore,THRESHOLDS,SCORE_SCALE} from "./src/config/scorePolicy.js";
test("normalized interview scores respect rank boundaries",()=>{
  assert.equal(normalizeScore(0),0);
  assert.equal(normalizeScore(SCORE_SCALE.RAW_MAX),100);
  assert.equal(normalizeScore(5),THRESHOLDS.PASS_NORMAL);
  assert.ok(normalizeScore(5.9)<THRESHOLDS.PASS_BOSS);
  assert.equal(normalizeScore(6),THRESHOLDS.PROMOTION);
});
