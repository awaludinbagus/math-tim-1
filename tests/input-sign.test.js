import test from "node:test";
import assert from "node:assert/strict";
import { toggleNumericSign } from "../src/ui/form.js";

test("toggle tanda numerik dapat menambah dan menghapus tanda minus", () => {
  assert.equal(toggleNumericSign("2"), "-2");
  assert.equal(toggleNumericSign("-2"), "2");
  assert.equal(toggleNumericSign("+1.5"), "-1.5");
  assert.equal(toggleNumericSign(""), "-");
});
