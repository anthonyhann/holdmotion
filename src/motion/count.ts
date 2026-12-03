import {Easing, interpolate} from "remotion";

/**
 * One count clock.
 * count-settle moves one integer from a sourced start to a sourced end,
 * then holds. The source line stays on screen. There is no ring and no bar.
 */
export const COUNT_CLOCK = {
  startFrame: 0,
  countFrames: 48,
} as const;

export const COUNT_MOTION = "count-settle" as const;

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

const assertEndpoint = (value: number, name: string) => {
  if (!Number.isInteger(value)) {
    throw new Error(`${name} must be an integer`);
  }
};

const assertStart = (startFrame: number) => {
  if (!Number.isInteger(startFrame) || startFrame < 0) {
    throw new Error("startFrame must be an integer >= 0");
  }
};

/** The frame when the count is exactly `to`, and every later frame stays there. */
export const countSettledAt = (startFrame: number = COUNT_CLOCK.startFrame) => {
  assertStart(startFrame);
  return startFrame + COUNT_CLOCK.countFrames;
};

/**
 * Integer shown at this frame.
 * Before the start frame this is exactly `from`.
 * At and after the settle frame this is exactly `to`.
 */
export const countAt = (
  frame: number,
  from: number,
  to: number,
  startFrame: number = COUNT_CLOCK.startFrame,
) => {
  assertFrame(frame);
  assertEndpoint(from, "from");
  assertEndpoint(to, "to");
  assertStart(startFrame);
  if (from === to) {
    throw new Error("from and to must differ");
  }
  const settled = countSettledAt(startFrame);
  if (frame <= startFrame) {
    return from;
  }
  if (frame >= settled) {
    return to;
  }
  const value = interpolate(frame, [startFrame, settled], [from, to], clampEase);
  const rounded = Math.round(value);
  if (from < to) {
    return Math.min(to, Math.max(from, rounded));
  }
  return Math.max(to, Math.min(from, rounded));
};

/** Reserved digit columns, so 15 and 120 occupy the same box. */
export const countSlots = (from: number, to: number) => {
  assertEndpoint(from, "from");
  assertEndpoint(to, "to");
  if (from === to) {
    throw new Error("from and to must differ");
  }
  return Math.max(String(from).length, String(to).length);
};

/** The citation has to be on screen. A missing 出处 means the number is not drawn. */
export const assertCountSource = (source: string) => {
  if (!source.includes("出处")) {
    throw new Error("source must put 出处 on screen");
  }
  if (/[0-9０-９%％]/.test(source)) {
    throw new Error("source must not carry another number");
  }
};

/** Copy around the count may not smuggle a second, unsourced figure. */
export const assertCountCopy = (value: string, name: string) => {
  if (value.length === 0) {
    throw new Error(`${name} must not be empty`);
  }
  if (/[0-9０-９%％]/.test(value)) {
    throw new Error(`${name} must not carry an unsourced digit`);
  }
};
