import test from "node:test";
import assert from "node:assert/strict";
import {
  createSet,
  emptySet,
  intersectSets,
  isReal,
  makeInterval,
  pointSet,
  realSet,
  setsEqual,
  unionSets,
} from "../src/core/intervals.js";
import { Fraction } from "../src/core/fraction.js";
import { formatSolutionSet } from "../src/format/solution-set.js";

test("himpunan kosong, real, dan titik diformat dengan benar", () => {
  assert.equal(formatSolutionSet(emptySet()), "∅");
  assert.equal(formatSolutionSet(realSet()), "ℝ");
  assert.equal(formatSolutionSet(pointSet(-1)), "{-1}");
});

test("interval tak berhingga memakai tanda kurung yang tepat", () => {
  const set = createSet([makeInterval(2, null, true, false)]);
  assert.equal(formatSolutionSet(set), "[2, ∞)");
});

test("gabungan yang bersinggungan dapat digabung", () => {
  const left = createSet([makeInterval(null, 0, false, false)]);
  const right = createSet([makeInterval(0, null, true, false)]);
  assert.ok(isReal(unionSets(left, right)));
});

test("dua interval terbuka yang bersinggungan tidak digabung", () => {
  const left = createSet([makeInterval(null, 0, false, false)]);
  const right = createSet([makeInterval(0, null, false, false)]);
  const result = unionSets(left, right);
  assert.equal(result.intervals.length, 2);
  assert.equal(formatSolutionSet(result), "(−∞, 0) atau (0, ∞)");
});

test("irisan dua kasus menghasilkan interval terbatas", () => {
  const left = createSet([makeInterval(null, 5, false, false)]);
  const right = createSet([makeInterval(-1, null, false, false)]);
  const result = intersectSets(left, right);
  assert.equal(formatSolutionSet(result), "(-1, 5)");
  assert.ok(setsEqual(result, createSet([makeInterval(-1, 5, false, false)])));
});

test("irisan yang tidak beririsan menghasilkan kosong", () => {
  const left = createSet([makeInterval(null, -1, false, false)]);
  const right = createSet([makeInterval(1, null, false, false)]);
  assert.equal(formatSolutionSet(intersectSets(left, right)), "∅");
});

test("titik memakai pecahan eksak", () => {
  const value = new Fraction(1n, 3n);
  assert.equal(formatSolutionSet(pointSet(value)), "{1/3}");
});
