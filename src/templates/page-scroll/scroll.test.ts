import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
import path from "node:path";
import {test} from "node:test";
import {pageScrollDefaults} from "../../content/defaults.ts";
import {cardTemplateIdSchema, pageScrollSchema} from "../../content/schemas.ts";
import {PAGE_SCROLL_FRAMES} from "../../content/timing.ts";
import {enterAt, settledAt} from "../../motion/stagger.ts";
import {tokens} from "../../tokens.ts";
import {
  PAGE,
  SCROLL_MOTION,
  pageSettledFrame,
  pointHome,
  rowTravel,
  scrollOffset,
  windowHeight,
} from "./scroll.ts";

const root = process.cwd();
const digit = /[0-9０-９%％]/;

test("scroll-settle rides the stagger clock and then holds", () => {
  assert.equal(SCROLL_MOTION, "scroll-settle");
  assert.equal(PAGE.count, 3);
  assert.equal(PAGE.row, 96);
  assert.equal(windowHeight(), 288);
  assert.equal(pageSettledFrame(), settledAt(2));
  assert.equal(pageSettledFrame(), 90);
  assert.ok(PAGE_SCROLL_FRAMES - pageSettledFrame() >= 45);
  assert.equal(scrollOffset(0), 0);
  assert.equal(scrollOffset(enterAt(0)), 0);
  assert.equal(rowTravel(24, 0), 84);
  assert.equal(scrollOffset(24), 84);
  assert.equal(scrollOffset(30), PAGE.row);
  assert.equal(scrollOffset(47), PAGE.row);
  assert.equal(scrollOffset(enterAt(1)), PAGE.row);
  assert.equal(scrollOffset(60), PAGE.row * 2);
  assert.equal(scrollOffset(77), PAGE.row * 2);
  assert.equal(scrollOffset(enterAt(2)), PAGE.row * 2);
  assert.equal(scrollOffset(90), windowHeight());
  assert.equal(scrollOffset(150), scrollOffset(90));
  assert.equal(scrollOffset(PAGE_SCROLL_FRAMES - 1), windowHeight());
});

test("one point is home before the next row starts to move", () => {
  assert.equal(pointHome(0, 0), false);
  assert.equal(pointHome(24, 0), false);
  assert.equal(pointHome(30, 0), true);
  assert.equal(pointHome(30, 1), false);
  assert.equal(pointHome(30, 2), false);
  assert.equal(pointHome(60, 0), true);
  assert.equal(pointHome(60, 1), true);
  assert.equal(pointHome(60, 2), false);
  assert.equal(pointHome(90, 2), true);
  assert.equal(pointHome(150, 2), pointHome(90, 2));
  for (const index of [0, 1, 2]) {
    assert.equal(rowTravel(enterAt(index), index), 0);
    assert.ok(rowTravel(enterAt(index) + 1, index) > 0);
    assert.ok(rowTravel(enterAt(index) + 1, index) < PAGE.row);
    assert.equal(rowTravel(settledAt(index), index), PAGE.row);
    assert.equal(rowTravel(settledAt(index) + 40, index), PAGE.row);
    if (index > 0) {
      assert.equal(pointHome(enterAt(index), index - 1), true);
      assert.equal(rowTravel(enterAt(index), index), 0);
    }
  }
});

test("each beat moves up and never past one row", () => {
  for (const index of [0, 1, 2]) {
    let previous = rowTravel(enterAt(index), index);
    for (let frame = enterAt(index) + 1; frame <= settledAt(index); frame += 1) {
      const traveled = rowTravel(frame, index);
      assert.ok(traveled >= previous, `index ${index} frame ${frame}`);
      assert.ok(traveled >= 0 && traveled <= PAGE.row);
      previous = traveled;
    }
  }
  let previous = 0;
  for (let frame = 0; frame <= pageSettledFrame(); frame += 1) {
    const offset = scrollOffset(frame);
    assert.ok(offset >= previous);
    assert.ok(offset <= windowHeight());
    previous = offset;
  }
  assert.equal(scrollOffset(91), scrollOffset(90));
});

test("bad page inputs are rejected", () => {
  assert.throws(() => scrollOffset(-1), /frame/);
  assert.throws(() => scrollOffset(1.5), /frame/);
  assert.throws(() => rowTravel(0, -1), /point index/);
  assert.throws(() => rowTravel(0, 3), /point index/);
  assert.throws(() => pointHome(0, 1.2), /point index/);
});

test("the shipped page is three points, and a camera or device fails", () => {
  assert.equal(pageScrollSchema.safeParse(pageScrollDefaults).success, true);
  assert.equal(pageScrollDefaults.points.length, 3);
  assert.equal(pageScrollDefaults.index, "07");
  assert.equal(pageScrollDefaults.title.includes(pageScrollDefaults.emphasis), true);
  assert.equal(
    pageScrollSchema.safeParse({...pageScrollDefaults, camera: "long"}).success,
    false,
  );
  assert.equal(
    pageScrollSchema.safeParse({...pageScrollDefaults, device: "frame"}).success,
    false,
  );
  assert.equal(
    pageScrollSchema.safeParse({...pageScrollDefaults, hover: true}).success,
    false,
  );
  assert.equal(
    pageScrollSchema.safeParse({...pageScrollDefaults, gloss: "读完 3 句"}).success,
    false,
  );
  assert.equal(
    pageScrollSchema.safeParse({
      ...pageScrollDefaults,
      points: [...pageScrollDefaults.points, "再加一句"],
    }).success,
    false,
  );
  const copy = [
    pageScrollDefaults.eyebrow,
    pageScrollDefaults.title,
    pageScrollDefaults.emphasis,
    pageScrollDefaults.gloss,
    ...pageScrollDefaults.points,
  ];
  for (const value of copy) {
    assert.equal(digit.test(value), false);
  }
  assert.equal(cardTemplateIdSchema.safeParse("page-scroll").success, false);
});

test("the page stays flat and does not borrow a second motion", () => {
  const source = readFileSync(
    path.join(root, "src/templates/page-scroll/PageScroll.tsx"),
    "utf8",
  );
  const motion = readFileSync(
    path.join(root, "src/templates/page-scroll/scroll.ts"),
    "utf8",
  );
  assert.equal(source.includes("motion={false}"), true);
  assert.equal(source.includes("useCurrentFrame"), true);
  assert.equal(source.includes("useFrame("), false);
  assert.equal(source.includes("translateY"), true);
  assert.equal(source.includes("translateX"), false);
  assert.equal(source.includes("opacity"), false);
  assert.equal(source.includes("borderRadius"), false);
  assert.equal(source.includes("scale("), false);
  assert.equal(source.includes("@react-three"), false);
  assert.equal(source.includes("from \"three\""), false);
  assert.equal(source.includes("StaggerList"), false);
  assert.equal(source.includes("MaskReveal"), false);
  assert.equal(source.includes("TypewriterLine"), false);
  assert.equal(source.includes("MotionPresets"), false);
  assert.equal(source.includes("AmbientLoop"), false);
  assert.equal(source.includes("PlanarCamera"), false);
  assert.equal(source.includes("IconStagger"), false);
  assert.equal(source.includes("DeviceFrame"), false);
  assert.equal(source.includes("space-onelongtake"), false);
  assert.equal(source.includes("tokens.color.hold"), false);
  assert.equal(motion.includes("from \"../../motion/stagger.ts\""), true);
  assert.equal(motion.includes("scroll-settle"), true);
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
    "src/templates/space-onelongtake/keys.ts",
    "src/templates/space-onelongtake/SpaceOnelongtake.tsx",
  ];
  for (const file of untouched) {
    const earlier = readFileSync(path.join(root, file), "utf8");
    assert.equal(earlier.includes("page-scroll"), false, file);
    assert.equal(earlier.includes("scrollOffset"), false, file);
    assert.equal(earlier.includes("scroll-settle"), false, file);
  }
});
