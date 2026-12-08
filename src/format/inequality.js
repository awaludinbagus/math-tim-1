/** Memformat ekspresi matematika menjadi teks yang mudah dibaca. */
export function formatLinearExpression(a, b) {
  const terms = [];

  if (!a.isZero()) {
    const absolute = a.abs();
    const coefficient = absolute.equals(1) ? "" : absolute.toString();
    terms.push({
      value: `${coefficient}x`,
      negative: a.isNegative(),
    });
  }

  if (!b.isZero() || terms.length === 0) {
    terms.push({ value: b.abs().toString(), negative: b.isNegative() });
  }

  return terms
    .map((term, index) => {
      if (index === 0) return `${term.negative ? "-" : ""}${term.value}`;
      return ` ${term.negative ? "-" : "+"} ${term.value}`;
    })
    .join("");
}

export function formatAbsoluteExpression(a, b) {
  return `|${formatLinearExpression(a, b)}|`;
}

export function formatFullInequality(a, b, c, operator, mode = "linear") {
  const left =
    mode === "absolute" ? formatAbsoluteExpression(a, b) : formatLinearExpression(a, b);
  return `${left} ${operator} ${c.toString()}`;
}

export function formatParenthesized(value) {
  return value.isNegative() ? `(${value.toString()})` : value.toString();
}
