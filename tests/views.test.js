import test from "node:test";
import assert from "node:assert/strict";
import { solveInequality } from "../src/core/solver.js";
import { renderGraph } from "../src/views/graph.js";
import { renderNumberLine } from "../src/views/number-line.js";
import { renderResults } from "../src/views/results.js";

function example(overrides = {}) {
  return solveInequality({
    mode: "absolute",
    a: "2",
    b: "1",
    c: "5",
    operator: "≥",
    ...overrides,
  });
}

test("grafik memuat SVG, fungsi, garis c, dan solusi", () => {
  const markup = renderGraph(example());
  assert.match(markup, /<svg/);
  assert.match(markup, /y = \|ax \+ b\|/);
  assert.match(markup, /y = 5/);
  assert.match(markup, /#059669/);
});

test("garis bilangan memuat bulatan penuh untuk ≥", () => {
  const markup = renderNumberLine(example());
  assert.match(markup, /fill="#059669"/);
  assert.match(markup, /marker-end="url\(#number-solution-arrow\)"/);
});

test("garis bilangan memakai bulatan kosong untuk <", () => {
  const markup = renderNumberLine(example({ a: "1", b: "-2", c: "3", operator: "<" }));
  assert.match(markup, /fill="#ffffff" stroke="#059669"/);
});

test("hasil lengkap memuat HP, grafik, garis bilangan, dan langkah", () => {
  const markup = renderResults(example({ a: "1", b: "1", c: "-2", operator: "<" }));
  assert.match(markup, /Himpunan penyelesaian/);
  assert.match(markup, /Grafik fungsi/);
  assert.match(markup, /Garis bilangan/);
  assert.match(markup, /Langkah penyelesaian/);
  assert.match(markup, /∅/);
  assert.doesNotMatch(markup, /NaN|Infinity/);
});
