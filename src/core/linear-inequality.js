import { Fraction } from "./fraction.js";
import {
  compareValues,
  isLessOperator,
  isStrictOperator,
  reverseOperator,
} from "./operators.js";
import { createSet, emptySet, leftRay, realSet, rightRay } from "./intervals.js";
import {
  formatFullInequality,
  formatLinearExpression,
  formatParenthesized,
} from "../format/inequality.js";

/** Menyelesaikan ax + b operator c dan menghasilkan langkah perhitungan. */
export function solveLinearInequality({ a, b, c, operator }) {
  const steps = [];
  const initialExpression = formatFullInequality(a, b, c, operator, "linear");

  if (a.isZero()) {
    const holds = compareValues(b, c, operator);
    steps.push({
      title: "Substitusi koefisien nol",
      lines: [
        `Karena a = 0, suku x hilang sehingga pertidaksamaan menjadi ${b.toString()} ${operator} ${c.toString()}.`,
        `Pernyataan tersebut ${holds ? "benar" : "salah"} untuk setiap x.`,
      ],
      note: holds
        ? "Semua bilangan real memenuhi, sehingga HP-nya adalah ℝ."
        : "Tidak ada bilangan real yang memenuhi, sehingga HP-nya adalah ∅.",
    });

    return {
      kind: "linear",
      solution: holds ? realSet() : emptySet(),
      boundary: null,
      steps,
      specialCase: "a-zero",
    };
  }

  const rightHandSide = c.subtract(b);
  steps.push({
    title: "Pindahkan suku tetap",
    lines: [
      initialExpression,
      `${formatLinearExpression(a, Fraction.zero)} ${operator} ${c.toString()} − (${formatParenthesized(b)})`,
      `${formatLinearExpression(a, Fraction.zero)} ${operator} ${rightHandSide.toString()}`,
    ],
    note: "Kurangi kedua ruas dengan b; tanda pertidaksamaan tidak berubah.",
  });

  const reversed = a.isNegative();
  const effectiveOperator = reversed ? reverseOperator(operator) : operator;
  const boundary = rightHandSide.divide(a);

  steps.push({
    title: reversed ? "Bagi dengan bilangan negatif" : "Bagi dengan koefisien x",
    lines: [
      `${formatLinearExpression(a, Fraction.zero)} ${operator} ${rightHandSide.toString()}`,
      `x ${effectiveOperator} (${rightHandSide.toString()}) ÷ (${formatParenthesized(a)}) = ${boundary.toString()}`,
    ],
    note: reversed
      ? "Karena a < 0, tanda pertidaksamaan harus dibalik."
      : "Karena a > 0, tanda pertidaksamaan tetap.",
  });

  const solution = buildOneSidedSolution(boundary, effectiveOperator);
  return {
    kind: "linear",
    solution,
    boundary,
    effectiveOperator,
    reversed,
    steps,
    specialCase: null,
  };
}

function buildOneSidedSolution(boundary, operator) {
  const closed = !isStrictOperator(operator);
  const interval = isLessOperator(operator)
    ? leftRay(boundary, closed)
    : rightRay(boundary, closed);
  return createSet([interval]);
}
