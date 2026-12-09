import { escapeMarkup } from "../utils/escape-markup.js";
import { formatFullInequality } from "../format/inequality.js";
import { formatSolutionSet, solutionDescription } from "../format/solution-set.js";

export function renderSummary(result) {
  const { input } = result;
  const description = solutionDescription(result.solution);
  const expression = formatFullInequality(
    input.a,
    input.b,
    input.c,
    input.operator,
    input.mode,
  );

  return `
    <article class="result-summary tone-${description.tone}">
      <div class="summary-main">
        <span class="summary-eyebrow">Himpunan penyelesaian</span>
        <div class="hp-value">${escapeMarkup(formatSolutionSet(result.solution))}</div>
        <p>${escapeMarkup(description.description)}</p>
      </div>
      <div class="summary-side">
        <span class="status-pill"><span class="status-dot"></span>${escapeMarkup(description.label)}</span>
        <span class="summary-expression">${escapeMarkup(expression)}</span>
        <span class="exact-note">Dihitung dengan pecahan eksak</span>
      </div>
    </article>
  `;
}
