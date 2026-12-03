import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
import path from "node:path";
import {test} from "node:test";
import {planarCameraDefaults} from "../content/defaults.ts";
import {cardTemplateIdSchema, planarCameraSchema} from "../content/schemas.ts";
import {PLANAR_CAMERA_FRAMES} from "../content/timing.ts";
import {tokens} from "../tokens.ts";
import {
  PLANAR_CLOCK,
  PLANAR_MOTION,
  PLANAR_POSE,
  planarAt,
  planarSettledAt,
} from "./planar.ts";

const root = process.cwd();
const settled = planarSettledAt();

const progress = (pose: ReturnType<typeof planarAt>) => {
  const pan =
    (PLANAR_POSE.panFrom - pose.pan) / (PLANAR_POSE.panFrom - PLANAR_POSE.panTo);
  const tilt =
    (PLANAR_POSE.tiltFrom - pose.tilt) /
    (PLANAR_POSE.tiltFrom - PLANAR_POSE.tiltTo);
  const push =
    (pose.push - PLANAR_POSE.pushFrom) / (PLANAR_POSE.pushTo - PLANAR_POSE.pushFrom);
  return {pan, tilt, push};
};

test("planar-settle parks, eases on one clock, and then holds", () => {
  assert.equal(PLANAR_MOTION, "planar-settle");
  assert.equal(PLANAR_CLOCK.moveFrames, 48);
  assert.equal(settled, 48);
  assert.equal(PLANAR_CAMERA_FRAMES - settled > 45, true);
  assert.deepEqual(planarAt(0), {
    pan: PLANAR_POSE.panFrom,
    tilt: PLANAR_POSE.tiltFrom,
    push: PLANAR_POSE.pushFrom,
  });
  assert.deepEqual(planarAt(settled), {
    pan: 0,
    tilt: 0,
    push: PLANAR_POSE.pushTo,
  });
  assert.deepEqual(planarAt(settled + 1), planarAt(settled));
  assert.deepEqual(planarAt(150), planarAt(settled));
  assert.deepEqual(planarAt(PLANAR_CAMERA_FRAMES - 1), planarAt(settled));

  const mid = planarAt(12);
  assert.equal(mid.pan, 27);
  assert.equal(mid.tilt, 16.875);
  assert.equal(mid.push, 1.023125);
  assert.notEqual(mid.pan, PLANAR_POSE.panFrom);
  assert.notEqual(mid.pan, PLANAR_POSE.panTo);
  assert.ok(mid.push > PLANAR_POSE.pushFrom);
  assert.ok(mid.push < PLANAR_POSE.pushTo);
});

test("pan, tilt, and push are one move", () => {
  const share = progress(planarAt(12));
  assert.ok(Math.abs(share.pan - share.tilt) < 1e-9);
  assert.ok(Math.abs(share.pan - share.push) < 1e-9);
  assert.ok(share.pan > 0.5);
  assert.ok(share.pan < 1);
  assert.equal(PLANAR_POSE.pushTo - PLANAR_POSE.pushFrom < 0.08, true);
});

test("each channel is monotonic and stays inside its ends", () => {
  let previous = planarAt(0);
  for (let frame = 1; frame <= settled; frame += 1) {
    const pose = planarAt(frame);
    assert.ok(pose.pan <= previous.pan, `pan ${frame}`);
    assert.ok(pose.tilt <= previous.tilt, `tilt ${frame}`);
    assert.ok(pose.push >= previous.push, `push ${frame}`);
    assert.ok(pose.pan >= PLANAR_POSE.panTo && pose.pan <= PLANAR_POSE.panFrom);
    assert.ok(pose.tilt >= PLANAR_POSE.tiltTo && pose.tilt <= PLANAR_POSE.tiltFrom);
    assert.ok(pose.push >= PLANAR_POSE.pushFrom && pose.push <= PLANAR_POSE.pushTo);
    previous = pose;
  }
});

test("a later start still holds the open pose, then the rest pose", () => {
  const start = 18;
  assert.equal(planarAt(0, start).pan, PLANAR_POSE.panFrom);
  assert.equal(planarAt(start, start).pan, PLANAR_POSE.panFrom);
  assert.equal(planarAt(start, start).push, PLANAR_POSE.pushFrom);
  assert.deepEqual(planarAt(planarSettledAt(start), start), {
    pan: 0,
    tilt: 0,
    push: PLANAR_POSE.pushTo,
  });
  assert.notEqual(planarAt(start + 12, start).pan, PLANAR_POSE.panFrom);
});

test("bad planar inputs are rejected", () => {
  assert.throws(() => planarAt(-1), /frame/);
  assert.throws(() => planarAt(1.5), /frame/);
  assert.throws(() => planarAt(0, -1), /startFrame/);
  assert.throws(() => planarAt(0, 1.2), /startFrame/);
});

test("the shipped plate is copy only, and a 3D scene flag fails", () => {
  assert.equal(planarCameraSchema.safeParse(planarCameraDefaults).success, true);
  assert.equal(planarCameraDefaults.title.includes(planarCameraDefaults.emphasis), true);
  assert.equal(
    planarCameraSchema.safeParse({...planarCameraDefaults, index: "01"}).success,
    false,
  );
  assert.equal(
    planarCameraSchema.safeParse({...planarCameraDefaults, scene: "3d"}).success,
    false,
  );
  assert.equal(
    planarCameraSchema.safeParse({...planarCameraDefaults, gloss: "推进 4"}).success,
    false,
  );
  assert.equal(cardTemplateIdSchema.safeParse("PlanarCamera").success, false);
});

test("PlanarCamera is not a hard-cut card and is not wired into earlier pictures", () => {
  const untouched = [
    "src/components/TypeLockup.tsx",
    "src/components/TypewriterLine.tsx",
    "src/components/MaskReveal.tsx",
    "src/components/StaggerList.tsx",
    "src/components/MotionPresets.tsx",
    "src/components/AmbientLoop.tsx",
    "src/components/CountUp.tsx",
    "src/templates/data-compare/DataCompare.tsx",
    "src/templates/diagram-explain/DiagramExplain.tsx",
    "src/templates/promo-sequence/PromoSequence.tsx",
    "src/templates/intro-open/IntroOpen.tsx",
    "src/templates/ui-feature-walk/UiFeatureWalk.tsx",
    "src/templates/space-onelongtake/keys.ts",
    "src/templates/space-onelongtake/SpaceOnelongtake.tsx",
  ];
  for (const file of untouched) {
    const source = readFileSync(path.join(root, file), "utf8");
    assert.equal(source.includes("PlanarCamera"), false, file);
    assert.equal(source.includes("planarAt"), false, file);
    assert.equal(source.includes("planar-settle"), false, file);
  }
  const component = readFileSync(
    path.join(root, "src/components/PlanarCamera.tsx"),
    "utf8",
  );
  assert.equal(component.includes("useCurrentFrame"), true);
  assert.equal(component.includes("useFrame("), false);
  assert.equal(component.includes("@react-three"), false);
  assert.equal(component.includes("from \"three\""), false);
  assert.equal(component.includes("Math.random"), false);
  assert.equal(component.includes("tokens.color.hold"), false);
  assert.equal(component.includes("opacity"), false);
  assert.equal(component.includes("%"), false);
  assert.equal(component.includes("tokens.safe.x"), true);
  assert.equal(component.includes("tokens.safe.top"), true);
  assert.equal(component.includes("scale("), true);
  const preview = readFileSync(
    path.join(root, "src/previews/PlanarCameraPreview.tsx"),
    "utf8",
  );
  assert.equal(preview.includes("TypeLockup"), true);
  assert.equal(preview.includes("motion={false}"), true);
  assert.equal(preview.includes("PlanarCamera"), true);
  assert.equal(preview.includes("useFrame("), false);
  assert.equal(preview.includes("opacity"), false);
  assert.equal(preview.includes("@react-three"), false);
  const motion = readFileSync(path.join(root, "src/motion/planar.ts"), "utf8");
  assert.equal(motion.includes("Math.random"), false);
  assert.equal(motion.includes("useFrame("), false);
  assert.equal(motion.includes("@react-three"), false);
  assert.equal(tokens.safe.x, 128);
  assert.equal(tokens.safe.top, 96);
});
