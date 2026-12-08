import { compareValues, isLessOperator } from "./operators.js";
import { intersectSets, unionSets } from "./intervals.js";
import { solveLinearInequality } from "./linear-inequality.js";
import {
  formatAbsoluteExpression,
  formatFullInequality,
  formatLinearExpression,
} from "../format/inequality.js";
import { formatSolutionSet } from "../format/solution-set.js";

/**
 * Menyelesaikan |ax + b| operator c melalui dua kasus:
 *   kasus 1: ax + b operator c
 *   kasus 2: -(ax + b) operator c
 * Kasus digabung dengan irisan untuk < / ≤, dan gabungan untuk > / ≥.
 */
export function solveAbsoluteInequality({ a, b, c, operator }) {
  const lessCase = isLessOperator(operator);
  const steps = [
    {
      title: "Ubah menjadi dua kasus",
      lines: [
        `Misalkan u = ${formatLinearExpression(a, b)}.`,
        `|u| ${operator} ${c.toString()} setara dengan dua pertidaksamaan berikut.`,
      ],
      note: lessCase
        ? "Untuk tanda < atau ≤, gabungkan kedua kasus dengan IRISAN (dan)."
        : "Untuk tanda > atau ≥, gabungkan kedua kasus dengan GABUNGAN (atau).",
    },
  ];

  const caseOne = solveLinearInequality({ a, b, c, operator });
  const negatedA = a.negate();
  const negatedB = b.negate();
  const caseTwo = solveLinearInequality({
    a: negatedA,
    b: negatedB,
    c,
    operator,
  });

  const solution = lessCase
    ? intersectSets(caseOne.solution, caseTwo.solution)
    : unionSets(caseOne.solution, caseTwo.solution);

  steps.push({
    title: "Gabungkan hasil kedua kasus",
    lines: [
      `Kasus 1: HP1 = ${formatSolutionSet(caseOne.solution)}`,
      `Kasus 2: HP2 = ${formatSolutionSet(caseTwo.solution)}`,
      `${lessCase ? "Irisan" : "Gabungan"} HP1 dan HP2 menghasilkan HP = ${formatSolutionSet(solution)}.`,
    ],
    note: lessCase
      ? "Nilai x harus memenuhi kedua kasus sekaligus."
      : "Nilai x cukup memenuhi salah satu kasus.",
  });

  const specialCase = getSpecialCase({ a, b, c, operator, solution });
  if (specialCase) {
    steps.push({
      title: "Periksa kasus khusus",
      lines: specialCase.lines,
      note: specialCase.note,
      tone: specialCase.tone,
    });
  }

  return {
    kind: "absolute",
    solution,
    operator,
    cases: [
      {
        label: "Kasus 1",
        expression: formatFullInequality(a, b, c, operator, "linear"),
        description: `Ambil bentuk dalam mutlak: ${formatLinearExpression(a, b)}.`,
        ...caseOne,
      },
      {
        label: "Kasus 2",
        expression: formatFullInequality(negatedA, negatedB, c, operator, "linear"),
        description: `Ambil bentuk negatif: −(${formatLinearExpression(a, b)}) = ${formatLinearExpression(negatedA, negatedB)}.`,
        ...caseTwo,
      },
    ],
    combineMode: lessCase ? "intersection" : "union",
    steps,
    specialCase: specialCase?.id ?? null,
  };
}

function getSpecialCase({ a, b, c, operator }) {
  if (c.isNegative()) {
    if (isLessOperator(operator)) {
      return {
        id: "negative-c-empty",
        tone: "empty",
        lines: [
          `Nilai mutlak selalu bernilai ≥ 0, sedangkan c = ${c.toString()} < 0.`,
          "Karena itu, tidak ada nilai x yang memenuhi pertidaksamaan.",
        ],
        note: "HP akhirnya adalah himpunan kosong (∅).",
      };
    }

    return {
      id: "negative-c-real",
      tone: "real",
      lines: [
        `Nilai mutlak selalu bernilai ≥ 0, sedangkan c = ${c.toString()} < 0.`,
        "Setiap nilai mutlak pasti lebih besar dari c, sehingga semua x memenuhi.",
      ],
      note: "HP akhirnya adalah seluruh bilangan real (ℝ).",
    };
  }

  if (c.isZero() && a.isZero()) {
    const holds = compareValues(b.abs(), 0, operator);
    return {
      id: "zero-c-a-zero",
      tone: holds ? "real" : "empty",
      lines: [
        `Karena a = 0 dan c = 0, pertidaksamaan menjadi |${b.toString()}| ${operator} 0.`,
        `Pernyataan tersebut ${holds ? "benar" : "salah"} untuk setiap x.`,
      ],
      note: holds ? "HP akhirnya adalah seluruh bilangan real (ℝ)." : "HP akhirnya adalah himpunan kosong (∅).",
    };
  }

  if (c.isZero()) {
    const relation = {
      "<": "Himpunan kosong, karena |u| tidak pernah kurang dari 0.",
      "≤": "Hanya titik dengan u = 0 yang memenuhi.",
      ">": "Semua bilangan real kecuali titik dengan u = 0.",
      "≥": "Semua bilangan real, karena |u| selalu ≥ 0.",
    }[operator];
    return {
      id: "zero-c",
      tone: "default",
      lines: [
        `Di sini c = 0 dan bentuk dalam mutlak adalah ${formatAbsoluteExpression(a, b)}.`,
        relation,
      ],
      note: "Kasus batas ini penting untuk memeriksa bulatan penuh atau kosong.",
    };
  }

  if (a.isZero()) {
    return {
      id: "a-zero",
      tone: "default",
      lines: [
        `Karena a = 0, bentuk dalam mutlak menjadi konstanta |${b.toString()}|.`,
        "Dengan demikian, hasil untuk semua x sama: entah seluruh real atau kosong.",
      ],
      note: `Pemeriksaan akhir: |${b.toString()}| ${operator} ${c.toString()}.`,
    };
  }

  return null;
}
