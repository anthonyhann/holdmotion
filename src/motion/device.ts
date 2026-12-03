/**
 * Geometry for one flat device bezel.
 * The outline is reserved from the first frame and does not travel.
 * There is no second clock. The picture inside keeps the walk's stagger beat.
 */
export const DEVICE_BEZEL = 32;
export const SCREEN_PAD = 48;

/** Square corners. A rounded handset silhouette is not this frame. */
export const DEVICE_RADIUS = 0;

export const deviceOffset = (frame: number) => {
  if (!Number.isInteger(frame) || frame < 0) {
    throw new Error("device frame must be a whole frame");
  }
  return 0;
};
