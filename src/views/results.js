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
        <article class="result-card graph-card" id="grafik">
          <header class="card-header">
            <div class="card-title-group">
              <span class="card-icon lavender" aria-hidden="true">
                <svg viewBox="0 0 24 24"><path d="M4 19V5M4 19h16"></path><path d="m7 15 4-5 3 3 5-7"></path></svg>
              </span>
              <div>
                <span class="card-kicker">Visualisasi · 01</span>
                <h3>Grafik fungsi</h3>
              </div>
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
            <div class="card-title-group">
              <span class="card-icon lime" aria-hidden="true">
                <svg viewBox="0 0 24 24"><path d="M3 12h18"></path><path d="m6 9-3 3 3 3M18 9l3 3-3 3"></path><circle cx="12" cy="12" r="2"></circle></svg>
              </span>
              <div>
                <span class="card-kicker">Visualisasi · 02</span>
                <h3>Garis bilangan</h3>
              </div>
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

      <article class="result-card steps-card" id="langkah">
        <header class="card-header">
          <div class="card-title-group">
            <span class="card-icon peach" aria-hidden="true">
              <svg viewBox="0 0 24 24"><path d="M8 6h12M8 12h12M8 18h12"></path><circle cx="4" cy="6" r="1"></circle><circle cx="4" cy="12" r="1"></circle><circle cx="4" cy="18" r="1"></circle></svg>
            </span>
            <div>
              <span class="card-kicker">Alur perhitungan</span>
              <h3>Langkah penyelesaian</h3>
            </div>
          </div>
          <span class="mini-badge">${result.kind === "absolute" ? "2 kasus" : "Linear"}</span>
        </header>
        ${renderSteps(result)}
      </article>
    </div>
  `;
}
