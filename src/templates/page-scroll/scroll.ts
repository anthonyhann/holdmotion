import {Easing, interpolate} from "remotion";
import {enterAt, settledAt} from "../../motion/stagger.ts";

/**
 * One page, one direction, one window.
 * The beat clock is the existing stagger enter frames.
 * The motion is not stagger-beat: nothing locks sideways.
 * The page moves up. A point is home only when its row has fully entered.
 * This is not a camera path, and it is not a device frame.
 */
export const SCROLL_MOTION = "scroll-settle" as const;

export const PAGE = {
  count: 3,
  row: 96,
} as const;

const easeOut = Easing.out(Easing.cubic);

const clampUnit = {
  extrapolateLeft: "clamp" as const,
  extrapolateRight: "clamp" as const,
  easing: easeOut,
};

const assertFrame = (frame: number) => {
  if (!Number.isInteger(frame) || frame < 0) {
    throw new Error("frame must be an integer >= 0");
  }
};

const assertIndex = (index: number) => {
  if (!Number.isInteger(index) || index < 0 || index >= PAGE.count) {
    throw new Error("point index out of range");
  }
};

export const windowHeight = () => PAGE.count * PAGE.row;

/** The last row is home. Later frames do not move. */
export const pageSettledFrame = () => settledAt(PAGE.count - 1);

/**
 * Pixels one row has traveled on its own beat.
 * Before the beat this is 0. At and after the settle frame this is PAGE.row.
 */
export const rowTravel = (frame: number, index: number) => {
  assertFrame(frame);
  assertIndex(index);
  if (frame >= settledAt(index)) {
    return PAGE.row;
  }
  const traveled = interpolate(
    frame,
    [enterAt(index), settledAt(index)],
    [0, PAGE.row],
    clampUnit,
  );
  return Math.max(0, Math.round(traveled));
};

/**
 * scroll-settle. How far the page has moved up, in whole pixels.
 * Three beats add into one channel. After the last beat this holds.
 */
export const scrollOffset = (frame: number) => {
  assertFrame(frame);
  let offset = 0;
  for (let index = 0; index < PAGE.count; index += 1) {
    offset += rowTravel(frame, index);
  }
  return offset;
};

/** True once that row has fully entered the window. */
export const pointHome = (frame: number, index: number) => {
  assertFrame(frame);
  assertIndex(index);
  return scrollOffset(frame) >= (index + 1) * PAGE.row;
};
