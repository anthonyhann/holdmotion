/**
 * One looping background clock. Geometric, not a color field.
 * phase-drift slides a repeating field by exactly one cell over the period.
 * Frame 0 and every multiple of the period share phase 0, so the seam matches.
 * A frame at another phase is a different picture. It is not a settled hold.
 */
export const AMBIENT_CLOCK = {
  periodFrames: 90,
} as const;

export const AMBIENT_MOTION = "phase-drift" as const;

/** Repeating dashes. One cell of travel brings the field back onto itself. */
export const AMBIENT_FIELD = {
  cell: 320,
  row: 312,
  dash: 36,
  opacity: 0.42,
} as const;

export type AmbientMark = {
  x: number;
  y: number;
};

const assertPeriod = (period: number) => {
  if (!Number.isInteger(period) || period <= 0) {
    throw new Error("period must be an integer > 0");
  }
};

const assertFrame = (frame: number) => {
  if (!Number.isInteger(frame) || frame < 0) {
    throw new Error("frame must be an integer >= 0");
  }
};

const assertSpan = (span: number) => {
  if (!Number.isFinite(span) || span <= 0) {
    throw new Error("span must be a finite number > 0");
  }
};

const assertBox = (width: number, height: number) => {
  if (!Number.isFinite(width) || !Number.isFinite(height) || width <= 0 || height <= 0) {
    throw new Error("width and height must be finite and > 0");
  }
};

/**
 * Phase in [0, 1).
 * Frame 0, frame `period`, and frame `2 * period` are all phase 0.
 */
export const ambientPhase = (
  frame: number,
  period: number = AMBIENT_CLOCK.periodFrames,
) => {
  assertFrame(frame);
  assertPeriod(period);
  return (frame % period) / period;
};

/**
 * Drift in [0, span).
 * The seam is 0. Halfway is half the span. Two different phases are not equal.
 */
export const ambientDrift = (
  frame: number,
  span: number = AMBIENT_FIELD.cell,
  period: number = AMBIENT_CLOCK.periodFrames,
) => {
  assertFrame(frame);
  assertSpan(span);
  assertPeriod(period);
  return ambientPhase(frame, period) * span;
};

/**
 * Dash positions for one frame.
 * The multiset at frame `n` equals the multiset at frame `n + period`:
 * the lattice repeats every cell, and the drift advances by one cell.
 */
export const ambientMarks = (
  frame: number,
  width: number,
  height: number,
  period: number = AMBIENT_CLOCK.periodFrames,
): AmbientMark[] => {
  assertFrame(frame);
  assertBox(width, height);
  assertPeriod(period);
  const {cell, row} = AMBIENT_FIELD;
  const drift = ambientDrift(frame, cell, period);
  const cols = Math.ceil(width / cell) + 2;
  const rows = Math.ceil(height / row) + 1;
  const marks: AmbientMark[] = [];
  for (let r = 0; r < rows; r += 1) {
    const stagger = r % 2 === 0 ? 0 : cell / 2;
    const y = r * row + row / 2;
    for (let c = -1; c < cols; c += 1) {
      marks.push({x: c * cell + stagger + drift, y});
    }
  }
  return marks;
};
