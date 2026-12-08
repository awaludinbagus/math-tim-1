export const OPERATORS = Object.freeze(["<", "≤", ">", "≥"]);

export const OPERATOR_LABELS = Object.freeze({
  "<": "kurang dari",
  "≤": "kurang dari atau sama dengan",
  ">": "lebih dari",
  "≥": "lebih dari atau sama dengan",
});

export function isLessOperator(operator) {
  return operator === "<" || operator === "≤";
}

export function isGreaterOperator(operator) {
  return operator === ">" || operator === "≥";
}

export function isStrictOperator(operator) {
  return operator === "<" || operator === ">";
}

export function reverseOperator(operator) {
  const reversed = { "<": ">", "≤": "≥", ">": "<", "≥": "≤" };
  if (!(operator in reversed)) {
    throw new Error(`Operator tidak dikenal: ${operator}`);
  }
  return reversed[operator];
}

export function compareValues(left, right, operator) {
  const comparison = left.compare(right);
  switch (operator) {
    case "<":
      return comparison < 0;
    case "≤":
      return comparison <= 0;
    case ">":
      return comparison > 0;
    case "≥":
      return comparison >= 0;
    default:
      throw new Error(`Operator tidak dikenal: ${operator}`);
  }
}
