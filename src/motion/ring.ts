import {Easing, interpolate} from "remotion";
import {SAFE_FRAME_FRAMES} from "../content/timing.ts";
import {COUNT_CLOCK} from "./count.ts";

/**
 * One ring clock.
 * arc-settle sweeps one sourced percent from an empty ring to its end,
 * then holds. The track and the source line stay on screen.
 * There is no bar, no calendar, and no formula.
 */
export const RING_CLOCK = {
  startFrame: 0,
  sweepFrames: 48,
} as const;

export const RING_MOTION = "arc-settle" as const;

/** The stroke sits inside this box. The box itself does not travel. */
export const RING_SIZE = 280;
export const RING_STROKE = 8;

const clampEase = {
  extrapolateLeft: "clamp",
  extrapolateRight: "clamp",
  easing: Easing.out(Easing.cubic),
} as const;

const assertFrame = (frame: number) => {
  if (!Number.isInteger(frame) || frame < 0) {
    throw new Error("frame must be an integer >= 0");
  }
};

const assertStart = (startFrame: number) => {
  if (!Number.isInteger(startFrame) || startFrame < 0) {
    throw new Error("startFrame must be an integer >= 0");
  }
};

/** A whole percent this component is allowed to settle on. */
export const assertRingPercent = (value: number, name: string) => {
  if (!Number.isInteger(value) || value < 1 || value > 100) {
    throw new Error(`${name} must be a whole percent from 1 to 100`);
  }
};

const assertShown = (value: number) => {
  if (!Number.isInteger(value) || value < 0 || value > 100) {
    throw new Error("shown percent must be a whole percent from 0 to 100");
  }
};

/**
 * The shipped percent: the count clock's share of the safe-frame proof.
 * 48 frames of 60 is 80. Both factors are already in the library.
 */
export const ringShare = () => {
  const percent = (COUNT_CLOCK.countFrames * 100) / SAFE_FRAME_FRAMES;
  if (!Number.isInteger(percent)) {
    throw new Error("ring share must be a whole percent");
  }
  assertRingPercent(percent, "share");
  return percent;
};

/** The frame when the arc is exactly `to`, and every later frame stays there. */
export const ringSettledAt = (startFrame: number = RING_CLOCK.startFrame) => {
  assertStart(startFrame);
  return startFrame + RING_CLOCK.sweepFrames;
};

/**
 * Percent shown at this frame.
 * Before the start frame this is exactly 0.
 * At and after the settle frame this is exactly `to`.
 */
export const percentAt = (
  frame: number,
  to: number,
  startFrame: number = RING_CLOCK.startFrame,
) => {
  assertFrame(frame);
  assertRingPercent(to, "to");
  assertStart(startFrame);
  const settled = ringSettledAt(startFrame);
  if (frame <= startFrame) {
    return 0;
  }
  if (frame >= settled) {
    return to;
  }
  const value = interpolate(frame, [startFrame, settled], [0, to], clampEase);
  const rounded = Math.round(value);
  return Math.min(to, Math.max(0, rounded));
};

/** Reserved digit columns, so 0 and 80 occupy the same box. The mark sits after them. */
export const percentSlots = (to: number) => {
  assertRingPercent(to, "to");
  return String(to).length;
};

/** Stroke-center radius. The whole stroke stays inside the box. */
export const ringRadius = () => (RING_SIZE - RING_STROKE) / 2;

export const ringCircumference = () => 2 * Math.PI * ringRadius();

/** Visible arc length for this percent. 0 is empty. 100 is the whole ring. */
export const arcLength = (percent: number) => {
  assertShown(percent);
  return (percent / 100) * ringCircumference();
};

/** The ring's box does not move. Only the arc length changes. */
export const ringOffset = (frame: number) => {
  assertFrame(frame);
  return 0;
};

/** The citation has to be on screen. A missing 出处 means the percent is not drawn. */
export const assertRingSource = (source: string) => {
  if (!source.includes("出处")) {
    throw new Error("source must put 出处 on screen");
  }
  if (/[0-9０-９%％]/.test(source)) {
    throw new Error("source must not carry another number");
  }
};

/** Copy around the ring may not smuggle a second, unsourced figure. */
export const assertRingCopy = (value: string, name: string) => {
  if (value.length === 0) {
    throw new Error(`${name} must not be empty`);
  }
  if (/[0-9０-９%％]/.test(value)) {
    throw new Error(`${name} must not carry an unsourced digit`);
  }
};
