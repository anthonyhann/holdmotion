import {interpolate, spring, useCurrentFrame, useVideoConfig} from "remotion";

/** One slide into rest. After the spring is home, x is exactly 0 so later frames match. */
export const LOCK_SPRING = {
  damping: 10,
  mass: 0.5,
  stiffness: 160,
} as const;

const TRAVEL = 72;

export const useLockShift = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const progress = spring({
    frame,
    fps,
    config: LOCK_SPRING,
  });
  const raw = interpolate(progress, [0, 1], [-TRAVEL, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "extend",
  });
  const x = Math.abs(progress - 1) < 0.001 ? 0 : Math.round(raw);
  return {x, progress};
};
