import test from "node:test";
import assert from "node:assert/strict";
import { solveInequality } from "../src/core/solver.js";
import { formatSolutionSet } from "../src/format/solution-set.js";
import { contains, isEmpty, isReal } from "../src/core/intervals.js";
import { Fraction } from "../src/core/fraction.js";
import { compareValues } from "../src/core/operators.js";

function solve(mode, a, b, c, operator) {
  return solveInequality({
    mode,
    a: String(a),
    b: String(b),
    c: String(c),
    operator,
  });
}

const requiredCases = [
  ["linear", 3, -2, 4, "≥", "[2, ∞)"],
  ["linear", -2, 4, 0, ">", "(−∞, 2)"],
  ["absolute", 1, -2, 3, "<", "(-1, 5)"],
  ["absolute", 2, 1, 5, "≥", "(−∞, -3] atau [2, ∞)"],
  ["absolute", 1, 1, -2, "<", "∅"],
  ["absolute", 1, 1, -2, "≥", "ℝ"],
  ["absolute", 1, 1, 0, "≤", "{-1}"],
  ["absolute", 1, 1, 0, ">", "(−∞, -1) atau (-1, ∞)"],
  ["linear", 0, 2, 1, "<", "∅"],
  ["linear", 0, 2, 2, "≥", "ℝ"],
];

for (const [mode, a, b, c, operator, expected] of requiredCases) {
  test(`${mode}: ${a}x + ${b} ${operator} ${c} menghasilkan ${expected}`, () => {
    const result = solve(mode, a, b, c, operator);
    assert.equal(formatSolutionSet(result.solution), expected);
  });
}

test("teks langkah aman untuk font mobile", () => {
  const result = solve("absolute", 2, 1, 5, "≥");
  const text = result.steps.flatMap((step) => step.lines).join(" ");
  assert.match(text, /HP1/);
  assert.match(text, /HP2/);
  assert.match(text, /atau/);
  assert.doesNotMatch(text, /[₁₂∩∪]/);
});

test("koefisien linear negatif membalik tanda pertidaksamaan", () => {
  const result = solve("linear", -3, 6, 0, "≥");
  assert.equal(result.reversed, true);
  assert.equal(result.effectiveOperator, "≤");
  assert.equal(formatSolutionSet(result.solution), "(−∞, 2]");
  assert.ok(result.steps.some((step) => /dibalik/.test(step.note)));
});

test("nilai mutlak menampilkan dua kasus dan irisan", () => {
  const result = solve("absolute", 1, -2, 3, "<");
  assert.equal(result.cases.length, 2);
  assert.equal(result.combineMode, "intersection");
  assert.equal(formatSolutionSet(result.cases[0].solution), "(−∞, 5)");
  assert.equal(formatSolutionSet(result.cases[1].solution), "(-1, ∞)");
});

test("nilai mutlak menampilkan dua kasus dan gabungan", () => {
  const result = solve("absolute", 2, 1, 5, "≥");
  assert.equal(result.combineMode, "union");
  assert.equal(formatSolutionSet(result.cases[0].solution), "[2, ∞)");
  assert.equal(formatSolutionSet(result.cases[1].solution), "(−∞, -3]");
});

test("a = 0 pada nilai mutlak diperlakukan sebagai konstanta", () => {
  assert.ok(isReal(solve("absolute", 0, 3, 3, "≥").solution));
  assert.ok(isEmpty(solve("absolute", 0, 3, 3, "<").solution));
});

test("hasil cocok dengan evaluasi langsung untuk beragam koefisien", () => {
  const operators = ["<", "≤", ">", "≥"];
  for (const mode of ["linear", "absolute"]) {
    for (const a of [-2, -1, 0, 1, 2]) {
      for (const b of [-2, 0, 3]) {
        for (const c of [-2, 0, 4]) {
          for (const operator of operators) {
            const result = solve(mode, a, b, c, operator);
            for (let x = -4; x <= 4; x += 1) {
              const linear = a * x + b;
              const left = mode === "absolute" ? Math.abs(linear) : linear;
              const expected = compareValues(Fraction.from(left), Fraction.from(c), operator);
              assert.equal(
                contains(result.solution, Fraction.from(x)),
                expected,
                `${mode}, a=${a}, b=${b}, c=${c}, ${operator}, x=${x}`,
              );
            }
          }
        }
      }
    }
  }
});
