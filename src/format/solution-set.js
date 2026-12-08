import { isEmpty, isReal } from "../core/intervals.js";

/** Notasi HP: ℝ, ∅, {a}, [a,b], (a,b), atau gabungan interval. */
export function formatSolutionSet(set) {
  if (isEmpty(set)) return "∅";
  if (isReal(set)) return "ℝ";

  return set.intervals.map(formatInterval).join(" atau ");
}

export function solutionDescription(set) {
  if (isEmpty(set)) {
    return {
      tone: "empty",
      label: "Himpunan kosong",
      description: "Tidak ada bilangan real yang memenuhi pertidaksamaan.",
    };
  }
  if (isReal(set)) {
    return {
      tone: "real",
      label: "Seluruh bilangan real",
      description: "Setiap bilangan real memenuhi pertidaksamaan.",
    };
  }
  return {
    tone: "default",
    label: "Himpunan penyelesaian",
    description: "Bagian garis bilangan berwarna hijau menunjukkan nilai x yang memenuhi.",
  };
}

function formatInterval(interval) {
  const { lower, upper, lowerClosed, upperClosed } = interval;

  if (lower !== null && upper !== null && lower.equals(upper)) {
    return `{${lower.toString()}}`;
  }

  const left = lower === null ? "−∞" : lower.toString();
  const right = upper === null ? "∞" : upper.toString();
  const leftBracket = lower === null ? "(" : lowerClosed ? "[" : "(";
  const rightBracket = upper === null ? ")" : upperClosed ? "]" : ")";
  return `${leftBracket}${left}, ${right}${rightBracket}`;
}
