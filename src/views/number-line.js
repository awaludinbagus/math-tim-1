import { isEmpty, isReal } from "../core/intervals.js";
import {
  chooseXDomain,
  createScale,
  escapeXml,
  formatTick,
  numericIntervalBounds,
} from "./plot-utils.js";

/** Menggambar garis bilangan dengan bulatan penuh/kosong dan arsiran hijau. */
export function renderNumberLine(result) {
  const width = 760;
  const height = 176;
  const left = 42;
  const right = width - 42;
  const y = 86;
  const xDomain = chooseXDomain(result.input, result.solution);
  const scaleX = createScale(xDomain, left, right);
  const step = (xDomain[1] - xDomain[0]) / 8;
  const parts = [];

  parts.push(`
    <defs>
      <marker id="number-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
        <path d="M 0 0 L 10 5 L 0 10 z" fill="#334155"></path>
      </marker>
      <marker id="number-solution-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
        <path d="M 0 0 L 10 5 L 0 10 z" fill="#059669"></path>
      </marker>
    </defs>
  `);

  for (let index = 0; index <= 8; index += 1) {
    const value = xDomain[0] + index * step;
    const x = scaleX(value);
    parts.push(`<line x1="${x}" y1="${y - 6}" x2="${x}" y2="${y + 6}" stroke="#94a3b8" stroke-width="1.5"></line>`);
    parts.push(`<text x="${x}" y="${y + 28}" text-anchor="middle" class="svg-tick">${escapeXml(formatTick(value))}</text>`);
  }

  parts.push(`<line x1="${left}" y1="${y}" x2="${right}" y2="${y}" stroke="#334155" stroke-width="2.5" marker-start="url(#number-arrow)" marker-end="url(#number-arrow)"></line>`);

  if (isEmpty(result.solution)) {
    parts.push(`<text x="${width / 2}" y="${y - 30}" text-anchor="middle" class="number-empty-label">Tidak ada nilai x yang dicoret</text>`);
  } else {
    for (const interval of result.solution.intervals) {
      const { start, end } = numericIntervalBounds(interval, xDomain);
      const x1 = scaleX(start);
      const x2 = scaleX(end);
      const startArrow = interval.lower === null ? ' marker-start="url(#number-solution-arrow)"' : "";
      const endArrow = interval.upper === null ? ' marker-end="url(#number-solution-arrow)"' : "";
      parts.push(`<line x1="${x1}" y1="${y}" x2="${x2}" y2="${y}" stroke="#059669" stroke-width="7" stroke-linecap="round"${startArrow}${endArrow}></line>`);

      if (interval.lower !== null) {
        parts.push(endpointCircle(x1, y, interval.lowerClosed));
        parts.push(`<text x="${x1}" y="${y - 20}" text-anchor="middle" class="svg-endpoint-label">${escapeXml(interval.lower.toString())}</text>`);
      }
      if (interval.upper !== null && (interval.lower === null || !interval.upper.equals(interval.lower))) {
        parts.push(endpointCircle(x2, y, interval.upperClosed));
        parts.push(`<text x="${x2}" y="${y - 20}" text-anchor="middle" class="svg-endpoint-label">${escapeXml(interval.upper.toString())}</text>`);
      }
    }
  }

  if (isReal(result.solution)) {
    parts.push(`<text x="${width / 2}" y="${y - 34}" text-anchor="middle" class="number-real-label">Semua bilangan real</text>`);
  }

  return `<svg viewBox="0 0 ${width} ${height}" class="number-line-svg" role="img" aria-label="Garis bilangan himpunan penyelesaian">
    <title>Garis bilangan himpunan penyelesaian</title>
    ${parts.join("\n")}
  </svg>`;
}

function endpointCircle(x, y, closed) {
  return `<circle cx="${x}" cy="${y}" r="7" fill="${closed ? "#059669" : "#ffffff"}" stroke="#059669" stroke-width="3"></circle>`;
}
