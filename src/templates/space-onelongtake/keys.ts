import {
  anticipate,
  overshoot,
  type ScalarKey,
} from "../../motion/continuity.ts";

/** Camera and title are held from this frame through the end of the shot. */
export const SETTLE_FRAME = 180;

export const TITLE_DELAY = 8;
export const LOOK_DELAY = 6;

export const TITLE_FROM = -72;
export const TITLE_TO = 0;
export const TITLE_ANTICIPATE = 0.12;
export const TITLE_OVERSHOOT = 0.045;

const Z_FROM = 6.4;
const Z_TO = -0.35;
const Z_ANTICIPATE = 0.08;
const Z_OVERSHOOT = 0.05;

const X_FROM = -0.15;
const X_TO = 0.08;
const X_ANTICIPATE = 0.08;
const X_OVERSHOOT = 0.05;

export const cameraXKeys: readonly ScalarKey[] = [
  {frame: 0, value: X_FROM},
  {frame: 10, value: anticipate(X_FROM, X_TO, X_ANTICIPATE)},
  {frame: 28, value: X_FROM},
  {frame: 110, value: -0.02},
  {frame: 164, value: overshoot(X_FROM, X_TO, X_OVERSHOOT)},
  {frame: SETTLE_FRAME, value: X_TO},
];

export const cameraYKeys: readonly ScalarKey[] = [
  {frame: 0, value: 0.95},
  {frame: SETTLE_FRAME, value: 0.9},
];

export const cameraZKeys: readonly ScalarKey[] = [
  {frame: 0, value: Z_FROM},
  {frame: 10, value: anticipate(Z_FROM, Z_TO, Z_ANTICIPATE)},
  {frame: 28, value: Z_FROM},
  {frame: 110, value: 3.4},
  {frame: 164, value: overshoot(Z_FROM, Z_TO, Z_OVERSHOOT)},
  {frame: SETTLE_FRAME, value: Z_TO},
];

/** Heading in radians. The gaze follows this table; it is not a second shot. */
export const yawKeys: readonly ScalarKey[] = [
  {frame: 0, value: 0},
  {frame: 110, value: 0.06},
  {frame: SETTLE_FRAME, value: 0},
];

export const titleLeaderKeys: readonly ScalarKey[] = [
  {frame: 0, value: TITLE_FROM},
  {frame: 12, value: anticipate(TITLE_FROM, TITLE_TO, TITLE_ANTICIPATE)},
  {frame: 30, value: TITLE_FROM},
  {frame: 150, value: overshoot(TITLE_FROM, TITLE_TO, TITLE_OVERSHOOT)},
  {frame: SETTLE_FRAME - TITLE_DELAY, value: TITLE_TO},
];
