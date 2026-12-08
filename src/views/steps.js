import { escapeHtml } from "../ui/dom.js";
import { formatSolutionSet } from "../format/solution-set.js";

/** Menampilkan langkah linear atau dua kasus nilai mutlak. */
export function renderSteps(result) {
  if (result.kind === "linear") {
    return `<ol class="step-flow">${result.steps.map(renderStep).join("")}</ol>`;
  }

  const intro = result.steps[0];
  const ending = result.steps.slice(1);
  const cases = result.cases
    .map(
      (caseItem, index) => `
        <article class="case-card">
          <div class="case-card-header">
            <span class="case-number">${index + 1}</span>
            <div>
              <h4>${escapeHtml(caseItem.label)}</h4>
              <p>${escapeHtml(caseItem.description)}</p>
            </div>
          </div>
          <div class="case-expression">${escapeHtml(caseItem.expression)}</div>
          <div class="case-solution">HP ${index + 1} = <strong>${escapeHtml(formatSolutionSet(caseItem.solution))}</strong></div>
          <ol class="step-flow nested">${caseItem.steps.map(renderStep).join("")}</ol>
        </article>
      `,
    )
    .join("");

  return `
    <ol class="step-flow">${renderStep(intro)}</ol>
    <div class="case-grid">${cases}</div>
    <ol class="step-flow final-steps">${ending.map(renderStep).join("")}</ol>
  `;
}

function renderStep(step, index = 0) {
  return `
    <li class="step-item${step.tone ? ` tone-${step.tone}` : ""}">
      <span class="step-marker">${index + 1}</span>
      <div class="step-content">
        <h4>${escapeHtml(step.title)}</h4>
        <div class="step-lines">
          ${step.lines.map((line) => `<div class="step-line">${escapeHtml(line)}</div>`).join("")}
        </div>
        ${step.note ? `<p class="step-note">${escapeHtml(step.note)}</p>` : ""}
      </div>
    </li>
  `;
}
