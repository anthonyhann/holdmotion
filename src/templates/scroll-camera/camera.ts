import {Easing, interpolate} from "remotion";
import {enterAt, settledAt} from "../../motion/stagger.ts";

/**
 * One long scroll, one direction, one camera.
 * The beat clock is the existing stagger enter frames.
 * The camera walks along the scroll. A station is home only when that
 * station fills the frame. The scroll itself does not move through a window.
 * This is not a small pan with tilt and push, and it is not a 3D shot.
 */
export const TRAVEL_MOTION = "travel-settle" as const;

export const REEL = {
  count: 3,
  /** One station is one full frame. The lead-in before station 0 is the same width. */
  view: 1920,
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
  if (!Number.isInteger(index) || index < 0 || index >= REEL.count) {
    throw new Error("station index out of range");
  }
};

/** Lead-in plus three stations. */
export const reelWidth = () => (REEL.count + 1) * REEL.view;

/** The last station fills the frame. Later frames do not move. */
export const cameraSettledFrame = () => settledAt(REEL.count - 1);

/**
 * Pixels one station's beat has carried the camera.
 * Before the beat this is 0. At and after the settle frame this is REEL.view.
 */
export const stationTravel = (frame: number, index: number) => {
  assertFrame(frame);
  assertIndex(index);
  if (frame >= settledAt(index)) {
    return REEL.view;
  }
  const traveled = interpolate(
    frame,
    [enterAt(index), settledAt(index)],
    [0, REEL.view],
    clampUnit,
  );
  return Math.max(0, Math.round(traveled));
};

/**
 * travel-settle. How far the camera has walked, in whole pixels.
 * Three beats add into one channel. After the last beat this holds.
 * Positive means the frame looks further along the scroll.
 */
export const cameraOffset = (frame: number) => {
  assertFrame(frame);
  let offset = 0;
  for (let index = 0; index < REEL.count; index += 1) {
    offset += stationTravel(frame, index);
  }
  return offset;
};

/** True once that station fills the frame. */
export const stationHome = (frame: number, index: number) => {
  assertFrame(frame);
  assertIndex(index);
  return cameraOffset(frame) >= (index + 1) * REEL.view;
};
