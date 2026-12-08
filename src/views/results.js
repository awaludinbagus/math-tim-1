import { renderSummary } from "./summary.js";
import { renderGraph } from "./graph.js";
import { renderNumberLine } from "./number-line.js";
import { renderSteps } from "./steps.js";

export function renderResults(result) {
  const graphEquation = result.input.mode === "absolute" ? "y = |ax + b|" : "y = ax + b";

  return `
    <div class="results-stack">
      ${renderSummary(result)}
      <div class="visual-grid">
        <article class="result-card graph-card">
          <header class="card-header">
            <div>
              <span class="card-kicker">Bentuk hasil 1</span>
              <h3>Grafik fungsi</h3>
            </div>
            <span class="equation-badge">${graphEquation}</span>
          </header>
          ${renderGraph(result)}
          <div class="graph-legend">
            <span><i class="legend-line blue"></i>Fungsi</span>
            <span><i class="legend-line orange"></i>Garis y = c</span>
            <span><i class="legend-line green"></i>Bagian yang memenuhi</span>
          </div>
        </article>

        <article class="result-card number-card">
          <header class="card-header">
            <div>
              <span class="card-kicker">Bentuk hasil 2</span>
              <h3>Garis bilangan</h3>
            </div>
            <span class="mini-badge">HP</span>
          </header>
          ${renderNumberLine(result)}
          <div class="number-legend">
            <span><i class="legend-circle closed"></i>Batas termasuk</span>
            <span><i class="legend-circle open"></i>Batas tidak termasuk</span>
          </div>
        </article>
      </div>

      <article class="result-card steps-card">
        <header class="card-header">
          <div>
            <span class="card-kicker">Alur perhitungan</span>
            <h3>Langkah penyelesaian</h3>
          </div>
          <span class="mini-badge">${result.kind === "absolute" ? "2 kasus" : "Linear"}</span>
        </header>
        ${renderSteps(result)}
      </article>
    </div>
  `;
}
