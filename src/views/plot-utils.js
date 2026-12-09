import { finiteBounds } from "../core/intervals.js";

export function evaluateFunction(input, x) {
  const { a, b, mode } = input;
  const linear = a.toNumber() * x + b.toNumber();
  return mode === "absolute" ? Math.abs(linear) : linear;
}

export function chooseXDomain(input, solution) {
  const points = [0];
  for (const bound of finiteBounds(solution)) {
    const value = bound.toNumber();
    if (Number.isFinite(value)) points.push(value);
  }

  const a = input.a.toNumber();
  const b = input.b.toNumber();
  const c = input.c.toNumber();

  if (input.mode === "absolute" && a !== 0) {
    points.push(-b / a);
    if (c >= 0) {
      points.push((-b - c) / a, (-b + c) / a);
    }
  } else if (input.mode === "linear" && a !== 0) {
    points.push((c - b) / a);
  }

  const finitePoints = points.filter(Number.isFinite);
  let minimum = Math.min(...finitePoints);
  let maximum = Math.max(...finitePoints);

  if (minimum === maximum) {
    minimum -= 2;
    maximum += 2;
  } else {
    const padding = Math.max((maximum - minimum) * 0.35, 0.75);
    minimum -= padding;
    maximum += padding;
  }

  return makeNiceDomain(minimum, maximum, 7);
}

export function chooseYDomain(input, xDomain) {
  const values = [0, input.c.toNumber()];
  const [xMin, xMax] = xDomain;

  values.push(evaluateFunction(input, xMin), evaluateFunction(input, xMax));

  if (input.mode === "absolute" && !input.a.isZero()) {
    const vertex = -input.b.toNumber() / input.a.toNumber();
    if (vertex >= xMin && vertex <= xMax) values.push(evaluateFunction(input, vertex));
  }

  const finiteValues = values.filter(Number.isFinite);
  let minimum = Math.min(...finiteValues);
  let maximum = Math.max(...finiteValues);

  if (minimum === maximum) {
    minimum -= 1;
    maximum += 1;
  } else {
    const padding = Math.max((maximum - minimum) * 0.18, 0.5);
    minimum -= padding;
    maximum += padding;
  }

  return makeNiceDomain(minimum, maximum, 5);
}

export function createScale(domain, rangeStart, rangeEnd) {
  const [minimum, maximum] = domain;
  return (value) =>
    rangeStart + ((value - minimum) / (maximum - minimum)) * (rangeEnd - rangeStart);
}

export function numericContains(set, value) {
  return set.intervals.some((interval) => {
    if (interval.lower !== null) {
      const lower = interval.lower.toNumber();
      if (value < lower || (value === lower && !interval.lowerClosed)) return false;
    }
    if (interval.upper !== null) {
      const upper = interval.upper.toNumber();
      if (value > upper || (value === upper && !interval.upperClosed)) return false;
    }
    return true;
  });
}

export function numericIntervalBounds(interval, xDomain) {
  return {
    start: interval.lower === null ? xDomain[0] : interval.lower.toNumber(),
    end: interval.upper === null ? xDomain[1] : interval.upper.toNumber(),
  };
}

export function renderEndpointCircle(x, y, closed, { radius = 5.5, strokeWidth = 2.5 } = {}) {
  return `<circle cx="${x}" cy="${y}" r="${radius}" fill="${closed ? "#059669" : "#ffffff"}" stroke="#059669" stroke-width="${strokeWidth}"></circle>`;
}

export function formatTick(value) {
  if (Math.abs(value) < 1e-10) return "0";
  const absolute = Math.abs(value);
  if (absolute >= 100000 || absolute < 0.0001) {
    return value.toExponential(1).replace("e+", "e").replace("-", "−");
  }
  const rounded = Number(value.toPrecision(4));
  return String(rounded).replace("-", "−");
}

function makeNiceDomain(minimum, maximum, targetTicks) {
  const rawStep = (maximum - minimum) / targetTicks;
  const step = niceStep(rawStep);
  const niceMinimum = Math.floor(minimum / step) * step;
  const niceMaximum = Math.ceil(maximum / step) * step;
  return [niceMinimum, niceMaximum];
}

function niceStep(rawStep) {
  if (!Number.isFinite(rawStep) || rawStep <= 0) return 1;
  const exponent = Math.floor(Math.log10(rawStep));
  const magnitude = 10 ** exponent;
  const fraction = rawStep / magnitude;
  const niceFraction = fraction <= 1 ? 1 : fraction <= 2 ? 2 : fraction <= 5 ? 5 : 10;
  return niceFraction * magnitude;
}
