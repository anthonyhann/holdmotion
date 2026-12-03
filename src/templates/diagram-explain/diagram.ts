import {revealedWidth, wipeSettledFrame} from "../../motion/mask.ts";
import {beatMark, beatShift, beatVisible, settledAt} from "../../motion/stagger.ts";

/**
 * Geometry for one relationship diagram.
 * Widths are whole pixels and stay inside the 760 column.
 * flow and matrix read the existing stagger beat. They do not start a second clock.
 * venn reads the existing mask wipe for the overlap only. The circles do not move.
 */

export const FLOW = {
  boxH: 72,
  stem: 36,
  count: 3,
} as const;

export const MATRIX = {
  labelW: 112,
  gap: 16,
  cellW: 308,
  cellH: 96,
  headH: 40,
  count: 4,
} as const;

export const VENN = {
  radius: 150,
  distance: 180,
  stageWidth: 760,
  stageHeight: 340,
  cy: 170,
  labelOutset: 70,
} as const;

const assertStep = (index: number) => {
  if (!Number.isInteger(index) || index < 0 || index >= FLOW.count) {
    throw new Error("flow step out of range");
  }
};

const assertStem = (index: number) => {
  if (!Number.isInteger(index) || index < 1 || index >= FLOW.count) {
    throw new Error("flow stem out of range");
  }
};

const assertCell = (index: number) => {
  if (!Number.isInteger(index) || index < 0 || index >= MATRIX.count) {
    throw new Error("matrix cell out of range");
  }
};

export const flowHeight = () => FLOW.count * FLOW.boxH + (FLOW.count - 1) * FLOW.stem;

/** The last flow beat is home. Later frames do not move. */
export const flowSettledFrame = () => settledAt(FLOW.count - 1);

export const flowLabelVisible = (frame: number, index: number) => {
  assertStep(index);
  return beatVisible(frame, index);
};

export const flowLabelShift = (frame: number, index: number) => {
  assertStep(index);
  if (!beatVisible(frame, index)) {
    return 0;
  }
  return beatShift(frame, index);
};

/** Stem into a later step. It finishes on that step's beat and then stays. */
export const stemReach = (frame: number, index: number) => {
  assertStem(index);
  return beatMark(frame, index, FLOW.stem);
};

export const matrixWidth = () =>
  MATRIX.labelW + MATRIX.gap + MATRIX.cellW + MATRIX.gap + MATRIX.cellW;

export const matrixHeight = () => MATRIX.headH + MATRIX.cellH * 2;

/** Reading order: left to right, then the next row. */
export const matrixIndex = (row: number, col: number) => {
  if (row !== 0 && row !== 1) {
    throw new Error("matrix row out of range");
  }
  if (col !== 0 && col !== 1) {
    throw new Error("matrix col out of range");
  }
  return row * 2 + col;
};

/** The fourth cell is the last beat. A 2×2 is four slots, not a fourth list line. */
export const matrixSettledFrame = () => settledAt(MATRIX.count - 1);

export const cellVisible = (frame: number, index: number) => {
  assertCell(index);
  return beatVisible(frame, index);
};

export const cellShift = (frame: number, index: number) => {
  assertCell(index);
  if (!beatVisible(frame, index)) {
    return 0;
  }
  return beatShift(frame, index);
};

/**
 * Two equal circles. The lens width is 2r − d.
 * Chosen so the half-chord is a whole number of pixels.
 */
export const vennLayout = () => {
  const {radius, distance, stageWidth, cy, labelOutset} = VENN;
  const half = distance / 2;
  const chord = radius * radius - half * half;
  if (chord < 0) {
    throw new Error("venn circles do not meet");
  }
  const h = Math.sqrt(chord);
  if (!Number.isInteger(h)) {
    throw new Error("venn chord must land on a whole pixel");
  }
  const mid = stageWidth / 2;
  const lensW = radius * 2 - distance;
  if (lensW <= 0) {
    throw new Error("venn lens must have a width");
  }
  const top = cy - h;
  const bottom = cy + h;
  // Both minor arcs are clockwise: the right circle's left edge, then the left circle's right edge.
  const path = `M ${mid} ${top} A ${radius} ${radius} 0 0 1 ${mid} ${bottom} A ${radius} ${radius} 0 0 1 ${mid} ${top} Z`;
  return {
    left: mid - half,
    right: mid + half,
    mid,
    cy,
    top,
    bottom,
    h,
    lensW,
    lensLeft: mid - lensW / 2,
    path,
    leftLabel: mid - half - labelOutset,
    rightLabel: mid + half + labelOutset,
  };
};

/** venn-overlap-reveal. Visible width of the lens. The circles are not this width. */
export const overlapRevealed = (frame: number) => {
  const {lensW} = vennLayout();
  return revealedWidth(frame, lensW, 0);
};

export const vennSettledFrame = () => wipeSettledFrame(0);
