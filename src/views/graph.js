import {
  chooseXDomain,
  chooseYDomain,
  createScale,
  escapeXml,
  evaluateFunction,
  formatTick,
  numericContains,
  numericIntervalBounds,
} from "./plot-utils.js";

/** Menggambar grafik fungsi dan garis y=c sebagai SVG responsif. */
export function renderGraph(result) {
  const { input, solution } = result;
  const width = 760;
  const height = 380;
  const margin = { left: 58, right: 30, top: 30, bottom: 44 };
  const plotLeft = margin.left;
  const plotRight = width - margin.right;
  const plotTop = margin.top;
  const plotBottom = height - margin.bottom;

  const xDomain = chooseXDomain(input, solution);
  const yDomain = chooseYDomain(input, xDomain);
  const scaleX = createScale(xDomain, plotLeft, plotRight);
  const scaleY = createScale(yDomain, plotBottom, plotTop);
  const axisY = scaleY(0);
  const axisX = scaleX(0);

  const xStep = (xDomain[1] - xDomain[0]) / 7;
  const yStep = (yDomain[1] - yDomain[0]) / 5;
  const parts = [];

  parts.push(`
    <defs>
      <marker id="arrow-axis" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
        <path d="M 0 0 L 10 5 L 0 10 z" fill="#475569"></path>
      </marker>
      <marker id="arrow-solution" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
        <path d="M 0 0 L 10 5 L 0 10 z" fill="#059669"></path>
      </marker>
      <clipPath id="plot-clip">
        <rect x="${plotLeft}" y="${plotTop}" width="${plotRight - plotLeft}" height="${plotBottom - plotTop}" rx="8"></rect>
      </clipPath>
    </defs>
  `);

  parts.push(`<rect x="${plotLeft}" y="${plotTop}" width="${plotRight - plotLeft}" height="${plotBottom - plotTop}" rx="8" fill="#f8fafc"></rect>`);

  for (let index = 0; index <= 7; index += 1) {
    const value = xDomain[0] + index * xStep;
    const x = scaleX(value);
    parts.push(`<line x1="${x}" y1="${plotTop}" x2="${x}" y2="${plotBottom}" stroke="#e2e8f0" stroke-width="1"></line>`);
    parts.push(`<text x="${x}" y="${plotBottom + 22}" text-anchor="middle" class="svg-tick">${escapeXml(formatTick(value))}</text>`);
  }

  for (let index = 0; index <= 5; index += 1) {
    const value = yDomain[0] + index * yStep;
    const y = scaleY(value);
    parts.push(`<line x1="${plotLeft}" y1="${y}" x2="${plotRight}" y2="${y}" stroke="#e2e8f0" stroke-width="1"></line>`);
    parts.push(`<text x="${plotLeft - 12}" y="${y + 4}" text-anchor="end" class="svg-tick">${escapeXml(formatTick(value))}</text>`);
  }

  parts.push(`<g clip-path="url(#plot-clip)">`);
  for (const interval of solution.intervals) {
    const { start, end } = numericIntervalBounds(interval, xDomain);
    const x1 = scaleX(start);
    const x2 = scaleX(end);
    const bandWidth = Math.max(x2 - x1, start === end ? 7 : 0);
    parts.push(`<rect x="${start === end ? x1 - bandWidth / 2 : x1}" y="${plotTop}" width="${bandWidth}" height="${plotBottom - plotTop}" fill="#10b981" opacity="0.09"></rect>`);
  }
  parts.push(`</g>`);

  parts.push(`<line x1="${plotLeft}" y1="${axisY}" x2="${plotRight}" y2="${axisY}" stroke="#475569" stroke-width="1.5" marker-end="url(#arrow-axis)"></line>`);
  parts.push(`<line x1="${axisX}" y1="${plotBottom}" x2="${axisX}" y2="${plotTop}" stroke="#475569" stroke-width="1.5" marker-end="url(#arrow-axis)"></line>`);
  parts.push(`<text x="${plotRight - 4}" y="${axisY - 10}" text-anchor="end" class="svg-axis-label">x</text>`);
  parts.push(`<text x="${axisX + 10}" y="${plotTop + 14}" class="svg-axis-label">y</text>`);

  const constantY = scaleY(input.c.toNumber());
  parts.push(`<line x1="${plotLeft}" y1="${constantY}" x2="${plotRight}" y2="${constantY}" stroke="#f59e0b" stroke-width="2.2" stroke-dasharray="7 6"></line>`);
  parts.push(`<text x="${plotRight - 8}" y="${constantY - 8}" text-anchor="end" class="svg-line-label constant">y = ${escapeXml(input.c.toString())}</text>`);

  const samples = createSamples(input, xDomain);
  const fullPath = samples
    .map((x, index) => `${index === 0 ? "M" : "L"} ${scaleX(x).toFixed(2)} ${scaleY(evaluateFunction(input, x)).toFixed(2)}`)
    .join(" ");
  parts.push(`<path d="${fullPath}" fill="none" stroke="#2563eb" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" clip-path="url(#plot-clip)"></path>`);

  const satisfyingPaths = [];
  let currentPath = [];
  for (let index = 1; index < samples.length; index += 1) {
    const left = samples[index - 1];
    const right = samples[index];
    const midpoint = (left + right) / 2;
    if (numericContains(solution, midpoint)) {
      currentPath.push(left, right);
    } else if (currentPath.length) {
      satisfyingPaths.push(currentPath);
      currentPath = [];
    }
  }
  if (currentPath.length) satisfyingPaths.push(currentPath);

  for (const segment of satisfyingPaths) {
    const path = segment
      .map((x, index) => `${index === 0 ? "M" : "L"} ${scaleX(x).toFixed(2)} ${scaleY(evaluateFunction(input, x)).toFixed(2)}`)
      .join(" ");
    parts.push(`<path d="${path}" fill="none" stroke="#059669" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" clip-path="url(#plot-clip)"></path>`);
  }

  const functionLabelX = xDomain[1] - (xDomain[1] - xDomain[0]) * 0.04;
  const functionLabelY = evaluateFunction(input, functionLabelX);
  parts.push(`<text x="${scaleX(functionLabelX)}" y="${scaleY(functionLabelY) - 10}" text-anchor="end" class="svg-line-label function">${input.mode === "absolute" ? "y = |ax + b|" : "y = ax + b"}</text>`);

  drawSolutionOnAxis(parts, solution, xDomain, scaleX, axisY);

  parts.push(`<text x="${width / 2}" y="${height - 5}" text-anchor="middle" class="svg-caption">Daerah hijau pada sumbu x adalah himpunan penyelesaian.</text>`);

  return `<svg viewBox="0 0 ${width} ${height}" class="graph-svg" role="img" aria-label="Grafik ${input.mode === "absolute" ? "nilai mutlak" : "linear"} dan penanda himpunan penyelesaian">
    <title>Grafik fungsi dan himpunan penyelesaian</title>
    ${parts.join("\n")}
  </svg>`;
}

function createSamples(input, xDomain) {
  const samples = [];
  const count = 280;
  for (let index = 0; index <= count; index += 1) {
    samples.push(xDomain[0] + ((xDomain[1] - xDomain[0]) * index) / count);
  }

  if (input.mode === "absolute" && !input.a.isZero()) {
    const vertex = -input.b.toNumber() / input.a.toNumber();
    if (vertex > xDomain[0] && vertex < xDomain[1]) samples.push(vertex);
  }

  return [...new Set(samples)].sort((left, right) => left - right);
}

function drawSolutionOnAxis(parts, solution, xDomain, scaleX, axisY) {
  for (const interval of solution.intervals) {
    const { start, end } = numericIntervalBounds(interval, xDomain);
    const x1 = scaleX(start);
    const x2 = scaleX(end);
    const startArrow = interval.lower === null ? ' marker-start="url(#arrow-solution)"' : "";
    const endArrow = interval.upper === null ? ' marker-end="url(#arrow-solution)"' : "";
    parts.push(`<line x1="${x1}" y1="${axisY}" x2="${x2}" y2="${axisY}" stroke="#059669" stroke-width="5" stroke-linecap="round"${startArrow}${endArrow}></line>`);

    if (interval.lower !== null) {
      parts.push(endpointCircle(x1, axisY, interval.lowerClosed));
    }
    if (interval.upper !== null && (interval.lower === null || !interval.upper.equals(interval.lower))) {
      parts.push(endpointCircle(x2, axisY, interval.upperClosed));
    }
  }
}

function endpointCircle(x, y, closed) {
  return `<circle cx="${x}" cy="${y}" r="5.5" fill="${closed ? "#059669" : "#ffffff"}" stroke="#059669" stroke-width="2.5"></circle>`;
}
