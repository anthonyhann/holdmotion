import {Matrix4, Quaternion, Vector3} from "three";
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

/** Vertical fov. ThreeCanvas and PerspectiveCamera both use this number. */
export const CAMERA_FOV = 42;

/** How far ahead the gaze sits. The heading itself is delayed by LOOK_DELAY. */
const LOOK_AHEAD = 6;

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

/** A point in front of the camera. Yaw is already the followed heading. */
export const lookTargetAt = (frame: number) => {
  const position = cameraPositionAt(frame);
  const yaw = yawAt(frame);
  return {
    x: position.x + Math.sin(yaw) * LOOK_AHEAD,
    y: 0.72,
    z: position.z - Math.cos(yaw) * LOOK_AHEAD,
  };
};

const lookMatrix = new Matrix4();
const lookQuaternionValue = new Quaternion();
const lookEye = new Vector3();
const lookAim = new Vector3();
const lookUp = new Vector3(0, 1, 0);

/**
 * Camera orientation for a look-at target.
 * R3F 9.2 applyProps writes an array onto the property, so a `lookAt` prop
 * would replace the method. The same aim is passed as a quaternion instead.
 * Matrix4.lookAt matches THREE.Camera.lookAt for a camera with no parent.
 */
export const lookQuaternion = (
  from: {x: number; y: number; z: number},
  to: {x: number; y: number; z: number},
): [number, number, number, number] => {
  lookEye.set(from.x, from.y, from.z);
  lookAim.set(to.x, to.y, to.z);
  lookMatrix.lookAt(lookEye, lookAim, lookUp);
  lookQuaternionValue.setFromRotationMatrix(lookMatrix);
  return [
    lookQuaternionValue.x,
    lookQuaternionValue.y,
    lookQuaternionValue.z,
    lookQuaternionValue.w,
  ];
};

/** Integer pixels so the title raster does not sit on a subpixel. */
export const titleShiftAt = (frame: number) =>
  Math.round(
    follow(frame, TITLE_DELAY, (leaderFrame) =>
      channelAt(leaderFrame, titleLeaderKeys),
    ),
  );
