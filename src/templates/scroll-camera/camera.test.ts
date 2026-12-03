import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
import path from "node:path";
import {test} from "node:test";
import {scrollCameraDefaults} from "../../content/defaults.ts";
import {cardTemplateIdSchema, scrollCameraSchema} from "../../content/schemas.ts";
import {SCROLL_CAMERA_FRAMES} from "../../content/timing.ts";
import {enterAt, settledAt} from "../../motion/stagger.ts";
import {tokens} from "../../tokens.ts";
import {
  REEL,
  TRAVEL_MOTION,
  cameraOffset,
  cameraSettledFrame,
  reelWidth,
  stationHome,
  stationTravel,
} from "./camera.ts";

const root = process.cwd();
const digit = /[0-9０-９%％]/;

test("travel-settle rides the stagger clock and then holds", () => {
  assert.equal(TRAVEL_MOTION, "travel-settle");
  assert.equal(REEL.count, 3);
  assert.equal(REEL.view, tokens.width);
  assert.equal(reelWidth(), REEL.view * 4);
  assert.equal(cameraSettledFrame(), settledAt(2));
  assert.equal(cameraSettledFrame(), 90);
  assert.ok(SCROLL_CAMERA_FRAMES - cameraSettledFrame() >= 45);
  assert.equal(cameraOffset(0), 0);
  assert.equal(cameraOffset(enterAt(0)), 0);
  assert.equal(stationTravel(24, 0), 1680);
  assert.equal(cameraOffset(24), 1680);
  assert.equal(cameraOffset(30), REEL.view);
  assert.equal(cameraOffset(47), REEL.view);
  assert.equal(cameraOffset(enterAt(1)), REEL.view);
  assert.equal(cameraOffset(60), REEL.view * 2);
  assert.equal(cameraOffset(77), REEL.view * 2);
  assert.equal(cameraOffset(enterAt(2)), REEL.view * 2);
  assert.equal(cameraOffset(90), REEL.view * 3);
  assert.equal(cameraOffset(150), cameraOffset(90));
  assert.equal(cameraOffset(SCROLL_CAMERA_FRAMES - 1), REEL.view * 3);
});

test("one station fills the frame before the next beat starts", () => {
  assert.equal(stationHome(0, 0), false);
  assert.equal(stationHome(24, 0), false);
  assert.equal(stationHome(30, 0), true);
  assert.equal(stationHome(30, 1), false);
  assert.equal(stationHome(30, 2), false);
  assert.equal(stationHome(60, 0), true);
  assert.equal(stationHome(60, 1), true);
  assert.equal(stationHome(60, 2), false);
  assert.equal(stationHome(90, 2), true);
  assert.equal(stationHome(150, 2), stationHome(90, 2));
  for (const index of [0, 1, 2]) {
    assert.equal(stationTravel(enterAt(index), index), 0);
    assert.ok(stationTravel(enterAt(index) + 1, index) > 0);
    assert.ok(stationTravel(enterAt(index) + 1, index) < REEL.view);
    assert.equal(stationTravel(settledAt(index), index), REEL.view);
    assert.equal(stationTravel(settledAt(index) + 40, index), REEL.view);
    if (index > 0) {
      assert.equal(stationHome(enterAt(index), index - 1), true);
      assert.equal(stationTravel(enterAt(index), index), 0);
    }
  }
});

test("each beat walks forward and never past one frame", () => {
  for (const index of [0, 1, 2]) {
    let previous = stationTravel(enterAt(index), index);
    for (let frame = enterAt(index) + 1; frame <= settledAt(index); frame += 1) {
      const traveled = stationTravel(frame, index);
      assert.ok(traveled >= previous, `index ${index} frame ${frame}`);
      assert.ok(traveled >= 0 && traveled <= REEL.view);
      previous = traveled;
    }
  }
  let previous = 0;
  for (let frame = 0; frame <= cameraSettledFrame(); frame += 1) {
    const offset = cameraOffset(frame);
    assert.ok(offset >= previous);
    assert.ok(offset <= REEL.view * REEL.count);
    previous = offset;
  }
  assert.equal(cameraOffset(91), cameraOffset(90));
});

test("bad camera inputs are rejected", () => {
  assert.throws(() => cameraOffset(-1), /frame/);
  assert.throws(() => cameraOffset(1.5), /frame/);
  assert.throws(() => stationTravel(0, -1), /station index/);
  assert.throws(() => stationTravel(0, 3), /station index/);
  assert.throws(() => stationHome(0, 1.2), /station index/);
});

test("the shipped reel is three stations, and a window or device fails", () => {
  assert.equal(scrollCameraSchema.safeParse(scrollCameraDefaults).success, true);
  assert.equal(scrollCameraDefaults.stations.length, 3);
  assert.equal(scrollCameraDefaults.index, "08");
  assert.equal(
    scrollCameraDefaults.title.includes(scrollCameraDefaults.emphasis),
    true,
  );
  assert.equal(
    scrollCameraSchema.safeParse({...scrollCameraDefaults, window: "fixed"}).success,
    false,
  );
  assert.equal(
    scrollCameraSchema.safeParse({...scrollCameraDefaults, device: "frame"}).success,
    false,
  );
  assert.equal(
    scrollCameraSchema.safeParse({...scrollCameraDefaults, planar: "pan"}).success,
    false,
  );
  assert.equal(
    scrollCameraSchema.safeParse({...scrollCameraDefaults, hover: true}).success,
    false,
  );
  assert.equal(
    scrollCameraSchema.safeParse({...scrollCameraDefaults, page: "scroll"}).success,
    false,
  );
  assert.equal(
    scrollCameraSchema.safeParse({...scrollCameraDefaults, gloss: "读完 3 站"}).success,
    false,
  );
  assert.equal(
    scrollCameraSchema.safeParse({
      ...scrollCameraDefaults,
      stations: [...scrollCameraDefaults.stations, "再加一站"],
    }).success,
    false,
  );
  const copy = [
    scrollCameraDefaults.eyebrow,
    scrollCameraDefaults.title,
    scrollCameraDefaults.emphasis,
    scrollCameraDefaults.gloss,
    ...scrollCameraDefaults.stations,
  ];
  for (const value of copy) {
    assert.equal(digit.test(value), false);
  }
  assert.equal(cardTemplateIdSchema.safeParse("scroll-camera").success, false);
});

test("the reel stays flat and does not borrow a second motion", () => {
  const source = readFileSync(
    path.join(root, "src/templates/scroll-camera/ScrollCamera.tsx"),
    "utf8",
  );
  const motion = readFileSync(
    path.join(root, "src/templates/scroll-camera/camera.ts"),
    "utf8",
  );
  assert.equal(source.includes("motion={false}"), true);
  assert.equal(source.includes("useCurrentFrame"), true);
  assert.equal(source.includes("useFrame("), false);
  assert.equal(source.includes("translateX"), true);
  assert.equal(source.includes("translateY"), false);
  assert.equal(source.includes("opacity"), false);
  assert.equal(source.includes("borderRadius"), false);
  assert.equal(source.includes("scale("), false);
  assert.equal(source.includes("@react-three"), false);
  assert.equal(source.includes("from \"three\""), false);
  assert.equal(source.includes("SafeFrame"), false);
  assert.equal(source.includes("StaggerList"), false);
  assert.equal(source.includes("MaskReveal"), false);
  assert.equal(source.includes("TypewriterLine"), false);
  assert.equal(source.includes("MotionPresets"), false);
  assert.equal(source.includes("AmbientLoop"), false);
  assert.equal(source.includes("PlanarCamera"), false);
  assert.equal(source.includes("IconStagger"), false);
  assert.equal(source.includes("DeviceFrame"), false);
  assert.equal(source.includes("space-onelongtake"), false);
  assert.equal(source.includes("page-scroll"), false);
  assert.equal(source.includes("tokens.color.hold"), false);
  assert.equal(motion.includes("from \"../../motion/stagger.ts\""), true);
  assert.equal(motion.includes("travel-settle"), true);
  assert.equal(motion.includes("useFrame"), false);
  assert.equal(motion.includes("Math.random"), false);
  assert.equal(motion.includes("#"), false);
  for (const value of Object.values(tokens.color)) {
    assert.equal(source.includes(value), false);
    assert.equal(motion.includes(value), false);
  }
  const untouched = [
    "src/components/TypeLockup.tsx",
    "src/components/TypewriterLine.tsx",
    "src/components/MaskReveal.tsx",
    "src/components/StaggerList.tsx",
    "src/components/MotionPresets.tsx",
    "src/components/AmbientLoop.tsx",
    "src/components/CountUp.tsx",
    "src/components/PlanarCamera.tsx",
    "src/components/IconStagger.tsx",
    "src/templates/data-compare/DataCompare.tsx",
    "src/templates/diagram-explain/DiagramExplain.tsx",
    "src/templates/promo-sequence/PromoSequence.tsx",
    "src/templates/intro-open/IntroOpen.tsx",
    "src/templates/ui-feature-walk/UiFeatureWalk.tsx",
    "src/templates/page-scroll/PageScroll.tsx",
    "src/templates/page-scroll/scroll.ts",
    "src/templates/space-onelongtake/keys.ts",
    "src/templates/space-onelongtake/SpaceOnelongtake.tsx",
    "src/motion/planar.ts",
  ];
  for (const file of untouched) {
    const earlier = readFileSync(path.join(root, file), "utf8");
    assert.equal(earlier.includes("scroll-camera"), false, file);
    assert.equal(earlier.includes("cameraOffset"), false, file);
    assert.equal(earlier.includes("travel-settle"), false, file);
  }
});
