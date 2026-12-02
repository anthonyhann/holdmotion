import {interpolate} from "remotion";
import {follow, sampleShared, type ScalarKey} from "../../motion/continuity.ts";
import {
  cameraXKeys,
  cameraYKeys,
  cameraZKeys,
  LOOK_DELAY,
  titleLeaderKeys,
  TITLE_DELAY,
  yawKeys,
} from "./keys.ts";

/**
 * Static camera prop, the same shape as the ThreeCanvas example: fov and position.
 * The moving pose is applied to the scene group (position and rotation).
 * An official camera-path API was not in the ThreeCanvas docs that were read.
 */
export const FIXED_CAMERA = {
  fov: 42,
  position: [0, 1.35, 5.6] as const,
};

const weightAt = (frame: number, start: number, end: number) =>
  interpolate(frame, [start, end], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

export const channelAt = (frame: number, keys: readonly ScalarKey[]) =>
  sampleShared(frame, keys, weightAt);

export const cameraPositionAt = (frame: number) => ({
  x: channelAt(frame, cameraXKeys),
  y: channelAt(frame, cameraYKeys),
  z: channelAt(frame, cameraZKeys),
});

export const yawAt = (frame: number) =>
  follow(frame, LOOK_DELAY, (leaderFrame) => channelAt(leaderFrame, yawKeys));

/** Integer pixels so the title raster does not sit on a subpixel. */
export const titleShiftAt = (frame: number) =>
  Math.round(
    follow(frame, TITLE_DELAY, (leaderFrame) =>
      channelAt(leaderFrame, titleLeaderKeys),
    ),
  );

export const rigAt = (frame: number) => {
  const camera = cameraPositionAt(frame);
  const [fixedX, fixedY, fixedZ] = FIXED_CAMERA.position;
  return {
    position: [fixedX - camera.x, fixedY - camera.y, fixedZ - camera.z] as [
      number,
      number,
      number,
    ],
    rotation: [0, -yawAt(frame), 0] as [number, number, number],
  };
};
