import {Easing, interpolate} from "remotion";

/**
 * Beats for a promo sequence.
 * Three lines fit before the composition holds. The gap is longer than the
 * move, so one line is home before the next one starts.
 */
export const STAGGER_BEAT = {
  firstEnter: 18,
  gap: 30,
  enterFrames: 12,
  travel: 28,
} as const;

/** Tick for a feature line. Bar for a release beat. Widths stay inside the 760 column. */
export const PROMO_MARK = {
  features: 56,
  release: 220,
} as const;

const easeOut = Easing.out(Easing.cubic);

const clampUnit = {
  extrapolateLeft: "clamp",
  extrapolateRight: "clamp",
  easing: easeOut,
} as const;

const assertIndex = (index: number) => {
  if (!Number.isInteger(index) || index < 0) {
    throw new Error("beat index must be an integer >= 0");
  }
};

export const enterAt = (index: number) => {
  assertIndex(index);
  return STAGGER_BEAT.firstEnter + index * STAGGER_BEAT.gap;
};

export const settledAt = (index: number) => enterAt(index) + STAGGER_BEAT.enterFrames;

/** True once the beat has started. The line does not fade in before that. */
export const beatVisible = (frame: number, index: number) => {
  assertIndex(index);
  return frame >= enterAt(index);
};

/** Horizontal offset. At and after the settle frame this is exactly 0. */
export const beatShift = (frame: number, index: number) => {
  const shift = interpolate(
    frame,
    [enterAt(index), settledAt(index)],
    [-STAGGER_BEAT.travel, 0],
    clampUnit,
  );
  if (frame >= settledAt(index)) {
    return 0;
  }
  return Math.round(shift);
};

/** Width of the beat mark. At and after the settle frame this is the full mark. */
export const beatMark = (frame: number, index: number, markWidth: number) => {
  if (!Number.isFinite(markWidth) || markWidth <= 0) {
    throw new Error("markWidth must be a positive finite number");
  }
  if (frame >= settledAt(index)) {
    return markWidth;
  }
  const width = interpolate(
    frame,
    [enterAt(index), settledAt(index)],
    [0, markWidth],
    clampUnit,
  );
  return Math.max(0, Math.round(width));
};
