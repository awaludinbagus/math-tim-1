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
  const typeLabel = input.mode === "absolute" ? "Nilai mutlak" : "Linear";
  const typeDetail = input.mode === "absolute"
    ? `Dua kasus · ${result.combineMode === "intersection" ? "Irisan" : "Gabungan"}`
    : `Satu variabel · ${result.reversed ? "Tanda dibalik" : "Tanda tetap"}`;
  const statusSymbol = description.tone === "empty" ? "∅" : description.tone === "real" ? "ℝ" : "✓";

  return `
    <article class="result-summary tone-${description.tone}">
      <div class="hp-card">
        <div class="hp-card-top">
          <span class="summary-eyebrow">Himpunan penyelesaian</span>
          <span class="status-pill"><span class="status-dot"></span>${escapeHtml(description.label)}</span>
        </div>
        <div class="hp-value">${escapeHtml(formatSolutionSet(result.solution))}</div>
        <p>${escapeHtml(description.description)}</p>
        <div class="hp-card-bottom">
          <span class="summary-expression">${escapeHtml(expression)}</span>
          <span class="exact-note">Pecahan eksak</span>
        </div>
        <span class="hp-orb hp-orb-one" aria-hidden="true"></span>
        <span class="hp-orb hp-orb-two" aria-hidden="true"></span>
      </div>

      <div class="metric-card metric-lime">
        <span class="metric-icon" aria-hidden="true">ƒ</span>
        <span class="metric-label">Jenis pertidaksamaan</span>
        <strong>${typeLabel}</strong>
        <small>${escapeHtml(typeDetail)}</small>
        <span class="metric-orb" aria-hidden="true"></span>
      </div>

      <div class="metric-card metric-purple">
        <span class="metric-label">Status hasil</span>
        <strong>${escapeHtml(description.label)}</strong>
        <small>${description.tone === "empty" ? "Tidak ada nilai yang memenuhi" : description.tone === "real" ? "Semua x memenuhi" : "Daerah solusi tersedia"}</small>
        <span class="metric-status-symbol" aria-hidden="true">${statusSymbol}</span>
      </div>
    </article>
  `;
}
