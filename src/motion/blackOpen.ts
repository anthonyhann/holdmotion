/**
 * black-open-then-title.
 * The night field holds with no title. At titleAt the existing TypeLockup
 * lock starts. This clock is not a second title motion and not a chapter cut.
 */
export const BLACK_OPEN = {
  titleAt: 36,
} as const;

export const blackOpenHolds = (frame: number) => {
  if (!Number.isInteger(frame) || frame < 0) {
    throw new Error("frame must be an integer >= 0");
  }
  return frame < BLACK_OPEN.titleAt;
};
