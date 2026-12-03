import {COUNT_CLOCK, countAt, countSlots} from "./count.ts";

/**
 * One ring clock.
 * ring-settle fills one stroke along the arc up to a sourced percent,
 * then holds. The integer in the ring is that same fill, read through
 * the existing count clock. It is not a second motion, and it does not
 * change CountUp. There is no bar, no calendar, and no formula.
 */
export const RING_MOTION = "ring-settle" as const;

export const RING_CLOCK = {
  startFrame: 0,
  fillFrames: COUNT_CLOCK.countFrames,
} as const;

/** Stroke sits on this radius. The disk inside stays empty. */
export const RING_RADIUS = 148;
export const RING_STROKE = 16;
export const RING_PAD = 1;
export const RING_BOX = RING_RADIUS * 2 + RING_STROKE + RING_PAD * 2;
export const RING_CENTER = RING_BOX / 2;

const assertStart = (startFrame: number) => {
  if (!Number.isInteger(startFrame) || startFrame < 0) {
    throw new Error("startFrame must be an integer >= 0");
  }
};

/** Bottom inset's share of the two vertical insets, as an integer percent. */
export const insetPercent = (top: number, bottom: number) => {
  if (!Number.isInteger(top) || top <= 0) {
    throw new Error("top inset must be a positive integer");
  }
  if (!Number.isInteger(bottom) || bottom <= 0) {
    throw new Error("bottom inset must be a positive integer");
  }
  const total = top + bottom;
  if ((bottom * 100) % total !== 0) {
    throw new Error("inset share must be an integer percent");
  }
  return (bottom * 100) / total;
};

export const assertRingPercent = (percent: number) => {
  if (!Number.isInteger(percent) || percent < 1 || percent > 100) {
    throw new Error("percent must be an integer from 1 to 100");
  }
};

/** The frame when the arc is exactly `percent`, and every later frame stays there. */
export const ringSettledAt = (startFrame: number = RING_CLOCK.startFrame) => {
  assertStart(startFrame);
  return startFrame + RING_CLOCK.fillFrames;
};

/**
 * Integer shown in the ring.
 * Before the start frame this is 0, the unfilled arc.
 * At and after the settle frame this is exactly `percent`.
 * The 0 is the empty start of this fill, not a second statistic.
 */
export const ringAt = (
  frame: number,
  percent: number,
  startFrame: number = RING_CLOCK.startFrame,
) => {
  assertRingPercent(percent);
  assertStart(startFrame);
  return countAt(frame, 0, percent, startFrame);
};

/** Reserved digit columns, so 0 and the end percent occupy the same box. */
export const ringSlots = (percent: number) => {
  assertRingPercent(percent);
  return countSlots(0, percent);
};

/** Share of the full circle. 60 is 0.6 of the stroke, not a full turn. */
export const ringFraction = (value: number) => {
  if (!Number.isInteger(value) || value < 0 || value > 100) {
    throw new Error("ring value must be an integer from 0 to 100");
  }
  return value / 100;
};

export const ringCircumference = () => 2 * Math.PI * RING_RADIUS;

/** Dash offset for a clockwise arc that starts at 12 o'clock. */
export const ringDashOffset = (value: number) =>
  ringCircumference() * (1 - ringFraction(value));
