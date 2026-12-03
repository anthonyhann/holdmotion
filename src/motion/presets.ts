import {Easing, interpolate} from "remotion";
import {anticipate, follow, overshoot} from "./continuity.ts";

/**
 * Shared timing presets. One clock each.
 * wind-back pulls opposite the travel, then goes to the rest value.
 * trail-settle is one travel: the lead arrives, the trail reads that lead
 * late and arrives after it. past-return goes past the rest value, then
 * comes back. At and after the settle frame every channel is exactly `to`.
 * These clocks are not wired into lock-settle, the typewriter, or the mask.
 */
export const PRESET_CLOCK = {
  windFrames: 18,
  travelFrames: 36,
  windRatio: 0.18,
  leadFrames: 36,
  trailFrames: 18,
  passFrames: 36,
  returnFrames: 18,
  passRatio: 0.16,
} as const;

export const PRESET_MOTION = {
  anticipate: "wind-back",
  follow: "trail-settle",
  overshoot: "past-return",
} as const;

export type MotionPresetName = keyof typeof PRESET_MOTION;

/** The proof column. The moving mark stays inside this width. */
export const PRESET_TRACK = {
  width: 760,
  from: 112,
  span: 480,
  bar: 16,
} as const;

const clampEase = {
  extrapolateLeft: "clamp",
  extrapolateRight: "clamp",
  easing: Easing.out(Easing.cubic),
} as const;

const assertPreset = (preset: MotionPresetName) => {
  if (
    preset !== "anticipate" &&
    preset !== "follow" &&
    preset !== "overshoot"
  ) {
    throw new Error("preset must be anticipate, follow, or overshoot");
  }
};

const assertStart = (startFrame: number) => {
  if (!Number.isInteger(startFrame) || startFrame < 0) {
    throw new Error("startFrame must be an integer >= 0");
  }
};

const assertFrame = (frame: number) => {
  if (!Number.isInteger(frame) || frame < 0) {
    throw new Error("frame must be an integer >= 0");
  }
};

const assertSpan = (from: number, to: number) => {
  if (!Number.isFinite(from) || !Number.isFinite(to)) {
    throw new Error("from and to must be finite");
  }
};

const settleSpan = (preset: MotionPresetName) => {
  if (preset === "anticipate") {
    return PRESET_CLOCK.windFrames + PRESET_CLOCK.travelFrames;
  }
  if (preset === "follow") {
    return PRESET_CLOCK.leadFrames + PRESET_CLOCK.trailFrames;
  }
  return PRESET_CLOCK.passFrames + PRESET_CLOCK.returnFrames;
};

export const presetSettledFrame = (
  preset: MotionPresetName,
  startFrame: number,
) => {
  assertPreset(preset);
  assertStart(startFrame);
  return startFrame + settleSpan(preset);
};

export const presetResting = (
  preset: MotionPresetName,
  frame: number,
  startFrame: number,
) => {
  assertFrame(frame);
  return frame >= presetSettledFrame(preset, startFrame);
};

const windBack = (frame: number, from: number, to: number, start: number) => {
  const windEnd = start + PRESET_CLOCK.windFrames;
  const settle = windEnd + PRESET_CLOCK.travelFrames;
  const pulled = anticipate(from, to, PRESET_CLOCK.windRatio);
  if (frame <= start) {
    return from;
  }
  if (frame >= settle) {
    return to;
  }
  if (frame <= windEnd) {
    return interpolate(frame, [start, windEnd], [from, pulled], clampEase);
  }
  return interpolate(frame, [windEnd, settle], [pulled, to], clampEase);
};

const leadAt = (frame: number, from: number, to: number, start: number) => {
  const arrive = start + PRESET_CLOCK.leadFrames;
  if (frame <= start) {
    return from;
  }
  if (frame >= arrive) {
    return to;
  }
  return interpolate(frame, [start, arrive], [from, to], clampEase);
};

const pastReturn = (frame: number, from: number, to: number, start: number) => {
  const passEnd = start + PRESET_CLOCK.passFrames;
  const settle = passEnd + PRESET_CLOCK.returnFrames;
  const past = overshoot(from, to, PRESET_CLOCK.passRatio);
  if (frame <= start) {
    return from;
  }
  if (frame >= settle) {
    return to;
  }
  if (frame <= passEnd) {
    return interpolate(frame, [start, passEnd], [from, past], clampEase);
  }
  return interpolate(frame, [passEnd, settle], [past, to], clampEase);
};

/**
 * Primary channel.
 * anticipate: the mark itself. follow: the lead. overshoot: the mark itself.
 */
export const presetOffset = (
  preset: MotionPresetName,
  frame: number,
  from: number,
  to: number,
  startFrame = 0,
) => {
  assertPreset(preset);
  assertFrame(frame);
  assertSpan(from, to);
  assertStart(startFrame);
  if (preset === "anticipate") {
    return windBack(frame, from, to, startFrame);
  }
  if (preset === "follow") {
    return leadAt(frame, from, to, startFrame);
  }
  return pastReturn(frame, from, to, startFrame);
};

/**
 * Trailing channel. Only follow has one: it reads the lead
 * `trailFrames` earlier, then rests on `to`.
 * anticipate and overshoot return the primary channel, so they
 * do not grow a second move.
 */
export const presetTrail = (
  preset: MotionPresetName,
  frame: number,
  from: number,
  to: number,
  startFrame = 0,
) => {
  assertPreset(preset);
  assertFrame(frame);
  assertSpan(from, to);
  assertStart(startFrame);
  if (preset !== "follow") {
    return presetOffset(preset, frame, from, to, startFrame);
  }
  if (frame <= startFrame) {
    return from;
  }
  if (frame >= presetSettledFrame(preset, startFrame)) {
    return to;
  }
  return follow(frame, PRESET_CLOCK.trailFrames, (at) =>
    leadAt(at, from, to, startFrame),
  );
};
