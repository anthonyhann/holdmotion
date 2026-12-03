import {Easing, interpolate} from "remotion";

/**
 * mask-reveal, mask-transition, and shape-transition.
 * One clock. The block stays where it will be read. A window uncovers it.
 * mask-reveal is the width that has become visible. mask-transition is that
 * same edge traveling from the left. They are one wipe, not two motions.
 * shape-transition is one circle opening from the center until it covers
 * the block. No liquid, no glitch, no shatter.
 */
export const MASK_WIPE = {
  openFrames: 48,
} as const;

const picture = 248;
const gap = 36;
const line = 128;

/** The proof block: a ruled picture, then one line. Width stays inside 760. */
export const MASK_PANEL = {
  width: 760,
  picture,
  gap,
  line,
  height: picture + gap + line,
} as const;

export type MaskWipe = "mask" | "shape";

const easeOut = Easing.out(Easing.cubic);

const clampUnit = {
  extrapolateLeft: "clamp",
  extrapolateRight: "clamp",
  easing: easeOut,
} as const;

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

const assertSpan = (width: number, height: number) => {
  if (!Number.isFinite(width) || width <= 0 || !Number.isFinite(height) || height <= 0) {
    throw new Error("mask span must be a positive finite size");
  }
};

export const wipeSettledFrame = (startFrame: number) => {
  assertStart(startFrame);
  return startFrame + MASK_WIPE.openFrames;
};

/** 0 before the wipe, exactly 1 at and after the settle frame. */
export const wipeProgress = (frame: number, startFrame: number) => {
  assertFrame(frame);
  const settled = wipeSettledFrame(startFrame);
  if (frame >= settled) {
    return 1;
  }
  if (frame <= startFrame) {
    return 0;
  }
  return interpolate(frame, [startFrame, settled], [0, 1], clampUnit);
};

export const wipeOpen = (frame: number, startFrame: number) =>
  wipeProgress(frame, startFrame) >= 1;

/**
 * mask-reveal. Visible width of a block that does not move.
 * At and after the settle frame this is the full width.
 */
export const revealedWidth = (
  frame: number,
  width: number,
  startFrame: number,
) => {
  assertSpan(width, 1);
  if (wipeOpen(frame, startFrame)) {
    return width;
  }
  return Math.max(0, Math.round(wipeProgress(frame, startFrame) * width));
};

/**
 * mask-transition. The leading edge of the same window.
 * It is the revealed width, not a second move.
 */
export const transitionEdge = (
  frame: number,
  width: number,
  startFrame: number,
) => revealedWidth(frame, width, startFrame);

/** Radius that reaches every corner of the block. */
export const shapeCoverRadius = (width: number, height: number) => {
  assertSpan(width, height);
  return Math.hypot(width / 2, height / 2);
};

/**
 * shape-transition. One circle, centered on the block.
 * At and after the settle frame the radius covers the corners.
 */
export const shapeRadius = (
  frame: number,
  width: number,
  height: number,
  startFrame: number,
) => {
  const cover = shapeCoverRadius(width, height);
  if (wipeOpen(frame, startFrame)) {
    return cover;
  }
  return Math.max(0, wipeProgress(frame, startFrame) * cover);
};

/** True when the rectangular window already includes this point. */
export const maskCovers = (
  x: number,
  y: number,
  frame: number,
  width: number,
  height: number,
  startFrame: number,
) => {
  assertSpan(width, height);
  const edge = revealedWidth(frame, width, startFrame);
  return x >= 0 && x < edge && y >= 0 && y < height;
};

/** True when the circle already includes this point. A zero radius covers nothing. */
export const shapeCovers = (
  x: number,
  y: number,
  frame: number,
  width: number,
  height: number,
  startFrame: number,
) => {
  const radius = shapeRadius(frame, width, height, startFrame);
  const dx = x - width / 2;
  const dy = y - height / 2;
  return dx * dx + dy * dy < radius * radius;
};
