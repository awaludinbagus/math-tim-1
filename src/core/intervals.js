import { Fraction } from "./fraction.js";

/**
 * Interval: { lower, upper, lowerClosed, upperClosed }
 * null pada lower/upper berarti tak hingga. Himpunan kosong direpresentasikan
 * oleh array intervals kosong; seluruh real oleh satu interval tak berhingga.
 */
export function emptySet() {
  return Object.freeze({ intervals: Object.freeze([]) });
}

export function realSet() {
  return Object.freeze({
    intervals: Object.freeze([
      Object.freeze({
        lower: null,
        upper: null,
        lowerClosed: false,
        upperClosed: false,
      }),
    ]),
  });
}

export function makeInterval(lower, upper, lowerClosed = false, upperClosed = false) {
  lower = lower === null ? null : Fraction.from(lower);
  upper = upper === null ? null : Fraction.from(upper);

  if (lower !== null) lowerClosed = Boolean(lowerClosed);
  if (upper !== null) upperClosed = Boolean(upperClosed);

  if (lower !== null && upper !== null) {
    const comparison = lower.compare(upper);
    if (comparison > 0) return null;
    if (comparison === 0 && !(lowerClosed && upperClosed)) return null;
  }

  return Object.freeze({ lower, upper, lowerClosed, upperClosed });
}

export function leftRay(boundary, closed = false) {
  return makeInterval(null, boundary, false, closed);
}

export function rightRay(boundary, closed = false) {
  return makeInterval(boundary, null, closed, false);
}

export function pointSet(value) {
  const interval = makeInterval(value, value, true, true);
  return interval ? createSet([interval]) : emptySet();
}

export function createSet(intervals) {
  const valid = intervals.filter(Boolean);
  if (valid.length === 0) return emptySet();

  const sorted = [...valid].sort(compareIntervals);
  const merged = [];

  for (const interval of sorted) {
    const previous = merged.at(-1);
    if (!previous || !shouldMerge(previous, interval)) {
      merged.push(interval);
      continue;
    }
    merged[merged.length - 1] = mergeIntervals(previous, interval);
  }

  return Object.freeze({
    intervals: Object.freeze(merged.map((interval) => Object.freeze(interval))),
  });
}

export function isEmpty(set) {
  return set.intervals.length === 0;
}

export function isReal(set) {
  return (
    set.intervals.length === 1 &&
    set.intervals[0].lower === null &&
    set.intervals[0].upper === null
  );
}

export function unionSets(...sets) {
  return createSet(sets.flatMap((set) => set.intervals));
}

export function intersectSets(leftSet, rightSet) {
  const intersections = [];
  for (const left of leftSet.intervals) {
    for (const right of rightSet.intervals) {
      const intersection = intersectIntervals(left, right);
      if (intersection) intersections.push(intersection);
    }
  }
  return createSet(intersections);
}

export function contains(set, value) {
  value = Fraction.from(value);
  return set.intervals.some((interval) => intervalContains(interval, value));
}

export function finiteBounds(set) {
  return set.intervals.flatMap((interval) => {
    const values = [];
    if (interval.lower !== null) values.push(interval.lower);
    if (interval.upper !== null) values.push(interval.upper);
    return values;
  });
}

export function setsEqual(left, right) {
  if (left.intervals.length !== right.intervals.length) return false;
  return left.intervals.every((interval, index) => {
    const other = right.intervals[index];
    return (
      boundsEqual(interval.lower, other.lower) &&
      boundsEqual(interval.upper, other.upper) &&
      interval.lowerClosed === other.lowerClosed &&
      interval.upperClosed === other.upperClosed
    );
  });
}

function boundsEqual(left, right) {
  if (left === null || right === null) return left === right;
  return left.equals(right);
}

function compareIntervals(left, right) {
  if (left.lower === null && right.lower !== null) return -1;
  if (left.lower !== null && right.lower === null) return 1;
  if (left.lower !== null && right.lower !== null) {
    const comparison = left.lower.compare(right.lower);
    if (comparison !== 0) return comparison;
    if (left.lowerClosed !== right.lowerClosed) return left.lowerClosed ? -1 : 1;
  }

  if (left.upper === null && right.upper !== null) return 1;
  if (left.upper !== null && right.upper === null) return -1;
  if (left.upper !== null && right.upper !== null) {
    const comparison = left.upper.compare(right.upper);
    if (comparison !== 0) return comparison;
    if (left.upperClosed !== right.upperClosed) return left.upperClosed ? 1 : -1;
  }
  return 0;
}

function shouldMerge(left, right) {
  if (left.upper === null) return true;
  if (right.lower === null) return true;

  const comparison = left.upper.compare(right.lower);
  if (comparison > 0) return true;
  return comparison === 0 && (left.upperClosed || right.lowerClosed);
}

function mergeIntervals(left, right) {
  let lower = left.lower;
  let lowerClosed = left.lowerClosed;

  if (lower === null || right.lower === null) {
    lower = null;
    lowerClosed = false;
  } else {
    const comparison = lower.compare(right.lower);
    if (comparison > 0) {
      lower = right.lower;
      lowerClosed = right.lowerClosed;
    } else if (comparison === 0) {
      lowerClosed = lowerClosed || right.lowerClosed;
    }
  }

  let upper = left.upper;
  let upperClosed = left.upperClosed;

  if (upper === null || right.upper === null) {
    upper = null;
    upperClosed = false;
  } else {
    const comparison = upper.compare(right.upper);
    if (comparison < 0) {
      upper = right.upper;
      upperClosed = right.upperClosed;
    } else if (comparison === 0) {
      upperClosed = upperClosed || right.upperClosed;
    }
  }

  return makeInterval(lower, upper, lowerClosed, upperClosed);
}

function intersectIntervals(left, right) {
  let lower;
  let lowerClosed;

  if (left.lower === null) {
    lower = right.lower;
    lowerClosed = right.lowerClosed;
  } else if (right.lower === null) {
    lower = left.lower;
    lowerClosed = left.lowerClosed;
  } else {
    const comparison = left.lower.compare(right.lower);
    if (comparison > 0) {
      lower = left.lower;
      lowerClosed = left.lowerClosed;
    } else if (comparison < 0) {
      lower = right.lower;
      lowerClosed = right.lowerClosed;
    } else {
      lower = left.lower;
      lowerClosed = left.lowerClosed && right.lowerClosed;
    }
  }

  let upper;
  let upperClosed;

  if (left.upper === null) {
    upper = right.upper;
    upperClosed = right.upperClosed;
  } else if (right.upper === null) {
    upper = left.upper;
    upperClosed = left.upperClosed;
  } else {
    const comparison = left.upper.compare(right.upper);
    if (comparison < 0) {
      upper = left.upper;
      upperClosed = left.upperClosed;
    } else if (comparison > 0) {
      upper = right.upper;
      upperClosed = right.upperClosed;
    } else {
      upper = left.upper;
      upperClosed = left.upperClosed && right.upperClosed;
    }
  }

  return makeInterval(lower, upper, lowerClosed, upperClosed);
}

function intervalContains(interval, value) {
  if (interval.lower !== null) {
    const comparison = value.compare(interval.lower);
    if (comparison < 0 || (comparison === 0 && !interval.lowerClosed)) return false;
  }
  if (interval.upper !== null) {
    const comparison = value.compare(interval.upper);
    if (comparison > 0 || (comparison === 0 && !interval.upperClosed)) return false;
  }
  return true;
}
