import { escapeHtml } from "../ui/dom.js";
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
        <div class="hp-value">${escapeHtml(formatSolutionSet(result.solution))}</div>
        <p>${escapeHtml(description.description)}</p>
      </div>
      <div class="summary-side">
        <span class="status-pill"><span class="status-dot"></span>${escapeHtml(description.label)}</span>
        <span class="summary-expression">${escapeHtml(expression)}</span>
        <span class="exact-note">Dihitung dengan pecahan eksak</span>
      </div>
    </article>
  `;
}
