import {Easing, interpolate} from "remotion";

/**
 * One planar camera clock.
 * planar-settle pans, tilts, and pushes a 2D frame, then holds.
 * The three channels share this clock. They are not three moves.
 * This is not a 3D camera and not the long take.
 */
export const PLANAR_CLOCK = {
  startFrame: 0,
  moveFrames: 48,
} as const;

export const PLANAR_MOTION = "planar-settle" as const;

/**
 * Plane pose, in view pixels and a unitless scale.
 * Positive pan and tilt park the column down and to the right.
 * Push starts at 1 and ends slightly larger. The column origin does not drift
 * from the scale; pan and tilt are what bring that origin home.
 */
export const PLANAR_POSE = {
  panFrom: 64,
  panTo: 0,
  tiltFrom: 40,
  tiltTo: 0,
  pushFrom: 1,
  pushTo: 1040 / 1000,
} as const;

const PUSH_FROM = 1000;
const PUSH_TO = 1040;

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

export type PlanarPose = {
  pan: number;
  tilt: number;
  push: number;
};

/** The frame when pan, tilt, and push are all at their end, and then hold. */
export const planarSettledAt = (startFrame: number = PLANAR_CLOCK.startFrame) => {
  assertStart(startFrame);
  return startFrame + PLANAR_CLOCK.moveFrames;
};

const restPose = (): PlanarPose => ({
  pan: PLANAR_POSE.panTo,
  tilt: PLANAR_POSE.tiltTo,
  push: PLANAR_POSE.pushTo,
});

const openPose = (): PlanarPose => ({
  pan: PLANAR_POSE.panFrom,
  tilt: PLANAR_POSE.tiltFrom,
  push: PLANAR_POSE.pushFrom,
});

/**
 * Camera pose at this frame.
 * Before the start frame the plane is parked.
 * At and after the settle frame every channel is exactly at its end.
 */
export const planarAt = (
  frame: number,
  startFrame: number = PLANAR_CLOCK.startFrame,
): PlanarPose => {
  assertFrame(frame);
  assertStart(startFrame);
  if (frame <= startFrame) {
    return openPose();
  }
  const settled = planarSettledAt(startFrame);
  if (frame >= settled) {
    return restPose();
  }
  const span = [startFrame, settled] as const;
  const permille = interpolate(frame, [...span], [PUSH_FROM, PUSH_TO], clampEase);
  return {
    pan: interpolate(
      frame,
      [...span],
      [PLANAR_POSE.panFrom, PLANAR_POSE.panTo],
      clampEase,
    ),
    tilt: interpolate(
      frame,
      [...span],
      [PLANAR_POSE.tiltFrom, PLANAR_POSE.tiltTo],
      clampEase,
    ),
    push: permille / PUSH_FROM,
  };
};
