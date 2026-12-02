import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
import path from "node:path";
import {test} from "node:test";
import {interpolate} from "remotion";
import {
  anticipate,
  follow,
  overshoot,
  sampleShared,
} from "../../motion/continuity.ts";
import {
  cameraXKeys,
  cameraZKeys,
  LOOK_DELAY,
  SETTLE_FRAME,
  titleLeaderKeys,
  TITLE_ANTICIPATE,
  TITLE_DELAY,
  TITLE_FROM,
  TITLE_OVERSHOOT,
  TITLE_TO,
  yawKeys,
} from "./keys.ts";
import {
  cameraPositionAt,
  channelAt,
  lookQuaternion,
  lookTargetAt,
  titleShiftAt,
  yawAt,
} from "./path.ts";

test("camera and title keys are built from anticipate and overshoot", () => {
  assert.equal(
    cameraZKeys[1]?.value,
    anticipate(cameraZKeys[0].value, cameraZKeys[5].value, 0.08),
  );
  assert.ok((cameraZKeys[1]?.value ?? 0) > cameraZKeys[0].value);
  assert.equal(
    cameraZKeys[4]?.value,
    overshoot(cameraZKeys[0].value, cameraZKeys[5].value, 0.05),
  );
  assert.ok((cameraZKeys[4]?.value ?? 0) < cameraZKeys[5].value);
  assert.equal(
    cameraXKeys[1]?.value,
    anticipate(cameraXKeys[0].value, cameraXKeys[5].value, 0.08),
  );
  assert.equal(
    titleLeaderKeys[1]?.value,
    anticipate(TITLE_FROM, TITLE_TO, TITLE_ANTICIPATE),
  );
  assert.ok((titleLeaderKeys[1]?.value ?? 0) < TITLE_FROM);
  assert.equal(
    titleLeaderKeys[3]?.value,
    overshoot(TITLE_FROM, TITLE_TO, TITLE_OVERSHOOT),
  );
  assert.ok((titleLeaderKeys[3]?.value ?? 0) > TITLE_TO);
});

test("interpolate matches the linear span weight", () => {
  const start = 28;
  const end = 110;
  for (const frame of [28, 50, 90, 110]) {
    const linear = (frame - start) / (end - start);
    const via = interpolate(frame, [start, end], [0, 1], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });
    assert.ok(Math.abs(via - linear) < 1e-12);
  }
});

test("the sampled camera matches the shared-velocity table", () => {
  for (const frame of [0, 10, 28, 90, 164, SETTLE_FRAME, 230]) {
    assert.equal(channelAt(frame, cameraZKeys), sampleShared(frame, cameraZKeys));
    assert.equal(channelAt(frame, cameraXKeys), sampleShared(frame, cameraXKeys));
  }
});

test("the shot pulls back, passes the mark, then holds", () => {
  const start = cameraPositionAt(0);
  const wound = cameraPositionAt(10);
  const passed = cameraPositionAt(164);
  const settled = cameraPositionAt(SETTLE_FRAME);
  const later = cameraPositionAt(230);
  assert.ok(wound.z > start.z);
  assert.ok(passed.z < settled.z);
  assert.deepEqual(settled, later);
  assert.deepEqual(cameraPositionAt(200), later);
  assert.equal(yawAt(200), yawAt(230));
  assert.equal(yawAt(200), 0);
});

test("the gaze is a looked-at quaternion and holds with the camera", () => {
  const straight = lookQuaternion({x: 0, y: 1, z: 5}, {x: 0, y: 1, z: 0});
  assert.ok(Math.abs(straight[0]) < 1e-6);
  assert.ok(Math.abs(straight[1]) < 1e-6);
  assert.ok(Math.abs(straight[2]) < 1e-6);
  assert.ok(Math.abs(straight[3] - 1) < 1e-6);
  const start = cameraPositionAt(0);
  const aim = lookTargetAt(0);
  assert.ok(aim.z < start.z);
  const held = lookQuaternion(cameraPositionAt(200), lookTargetAt(200));
  const later = lookQuaternion(cameraPositionAt(230), lookTargetAt(230));
  for (let index = 0; index < 4; index += 1) {
    assert.ok(Math.abs(held[index] - later[index]) < 1e-9);
  }
});

test("the title follows the leader and is still after the hold", () => {
  const leader = (frame: number) => sampleShared(frame, titleLeaderKeys);
  assert.ok(leader(12) < TITLE_FROM);
  assert.equal(follow(SETTLE_FRAME, TITLE_DELAY, leader), TITLE_TO);
  assert.equal(titleShiftAt(200), 0);
  assert.equal(titleShiftAt(230), 0);
  assert.ok(titleShiftAt(0) <= TITLE_FROM);
  const gaze = follow(40, LOOK_DELAY, (frame: number) =>
    sampleShared(frame, yawKeys),
  );
  assert.equal(gaze, yawAt(40));
});

test("this shot does not hard-cut, and hard-cut templates stay hard-cut", () => {
  const root = process.cwd();
  const shot = readFileSync(
    path.join(root, "src/templates/space-onelongtake/SpaceOnelongtake.tsx"),
    "utf8",
  );
  assert.equal(shot.includes("<Sequence"), false);
  assert.equal(shot.includes("ThreeCanvas"), true);
  assert.equal(shot.includes("useCurrentFrame"), true);
  assert.equal(shot.includes("PerspectiveCamera"), true);
  assert.equal(shot.includes("Environment"), true);
  assert.equal(shot.includes("frames={1}"), true);
  for (const file of [
    "src/templates/landscape-lesson/LandscapeLesson.tsx",
    "src/templates/portrait-explain/PortraitExplain.tsx",
    "src/templates/oral-timeline/OralTimeline.tsx",
  ]) {
    const source = readFileSync(path.join(root, file), "utf8");
    assert.equal(source.includes("<Sequence"), true, file);
    assert.equal(source.includes("space-onelongtake"), false, file);
  }
});
