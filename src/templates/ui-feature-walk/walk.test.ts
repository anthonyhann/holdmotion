import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
import path from "node:path";
import {test} from "node:test";
import {
  uiFeatureWalkDefaults,
  uiFeatureWalkSegmentDefaults,
  uiFeatureWalkStepsDefaults,
} from "../../content/defaults.ts";
import {cardTemplateIdSchema, uiFeatureWalkSchema} from "../../content/schemas.ts";
import {UI_FEATURE_WALK_FRAMES} from "../../content/timing.ts";
import {settledAt} from "../../motion/stagger.ts";
import {tokens} from "../../tokens.ts";
import {
  CELL_INNER,
  CELL_OUTER,
  UI_MARK,
  segmentMark,
  selectedSegment,
  sheetOpen,
  sheetSlot,
  stepLit,
  stepProgress,
  stepReach,
} from "./walk.ts";

const root = process.cwd();

test("the walk reuses the stagger clock and then holds", () => {
  assert.equal(settledAt(0), 30);
  assert.equal(settledAt(2), 90);
  assert.ok(UI_FEATURE_WALK_FRAMES - settledAt(2) >= 45);
  assert.equal(sheetOpen(0, 3), 0);
  assert.equal(sheetOpen(settledAt(0), 3), sheetSlot(3));
  assert.equal(sheetOpen(settledAt(0), 3), sheetOpen(150, 3));
  assert.equal(sheetOpen(90, 3), sheetOpen(150, 3));
});

test("a segment selection is exclusive and rests on the beat", () => {
  assert.equal(selectedSegment(0, 3), -1);
  assert.equal(selectedSegment(settledAt(0), 3), 0);
  assert.equal(selectedSegment(settledAt(1), 3), 1);
  assert.equal(selectedSegment(settledAt(2), 3), 2);
  assert.equal(segmentMark(settledAt(0), 0, 3), CELL_INNER);
  assert.equal(segmentMark(settledAt(1), 0, 3), 0);
  assert.equal(segmentMark(settledAt(2), 2, 3), CELL_INNER);
  assert.equal(segmentMark(150, 2, 3), segmentMark(90, 2, 3));
  for (const frame of [30, 60, 90, 150]) {
    const lit = [0, 1, 2].filter((index) => segmentMark(frame, index, 3) > 0);
    assert.equal(lit.length, 1);
  }
});

test("steps accumulate along the same beats and then stay", () => {
  assert.equal(stepProgress(0, 3), 0);
  assert.equal(stepLit(0, 0, 3), false);
  assert.equal(stepProgress(settledAt(0), 3), CELL_OUTER);
  assert.equal(stepLit(settledAt(0), 0, 3), true);
  assert.equal(stepLit(settledAt(0), 1, 3), false);
  assert.equal(stepLit(settledAt(1), 1, 3), true);
  assert.equal(stepLit(settledAt(1), 2, 3), false);
  assert.equal(stepProgress(settledAt(2), 3), stepReach(2, 3));
  assert.equal(stepReach(2, 3), 760);
  assert.equal(stepLit(settledAt(2), 2, 3), true);
  assert.equal(stepProgress(150, 3), stepProgress(90, 3));
  assert.ok(stepProgress(settledAt(1), 3) > stepProgress(settledAt(0), 3));
});

test("bad walk counts are rejected", () => {
  assert.throws(() => sheetSlot(0));
  assert.throws(() => sheetSlot(4));
  assert.throws(() => selectedSegment(0, 0));
  assert.throws(() => stepReach(3, 3));
});

test("the three walks share one id and different sentences", () => {
  assert.equal(uiFeatureWalkDefaults.walk, "overlay");
  assert.equal(uiFeatureWalkSegmentDefaults.walk, "segment");
  assert.equal(uiFeatureWalkStepsDefaults.walk, "steps");
  assert.equal(uiFeatureWalkDefaults.index, "05");
  assert.equal(uiFeatureWalkSegmentDefaults.index, "05");
  assert.equal(uiFeatureWalkStepsDefaults.index, "05");
  assert.notEqual(uiFeatureWalkDefaults.title, uiFeatureWalkSegmentDefaults.title);
  assert.notEqual(uiFeatureWalkDefaults.title, uiFeatureWalkStepsDefaults.title);
  assert.notEqual(uiFeatureWalkSegmentDefaults.title, uiFeatureWalkStepsDefaults.title);
  assert.equal(uiFeatureWalkDefaults.points.length, 3);
  assert.equal(uiFeatureWalkSchema.safeParse(uiFeatureWalkDefaults).success, true);
  assert.equal(uiFeatureWalkSchema.safeParse(uiFeatureWalkSegmentDefaults).success, true);
  assert.equal(uiFeatureWalkSchema.safeParse(uiFeatureWalkStepsDefaults).success, true);
  assert.equal(
    uiFeatureWalkSchema.safeParse({...uiFeatureWalkDefaults, walk: "device"}).success,
    false,
  );
  assert.equal(cardTemplateIdSchema.safeParse("ui-feature-walk").success, false);
  assert.equal(UI_MARK > 0 && UI_MARK < tokens.measure, true);
});

test("the walk stays a flat template on the existing list", () => {
  const source = readFileSync(
    path.join(root, "src/templates/ui-feature-walk/UiFeatureWalk.tsx"),
    "utf8",
  );
  const motion = readFileSync(
    path.join(root, "src/templates/ui-feature-walk/walk.ts"),
    "utf8",
  );
  assert.equal(source.includes("StaggerList"), true);
  assert.equal(source.includes("motion={false}"), true);
  assert.equal(source.includes("useCurrentFrame"), true);
  assert.equal(source.includes("tokens.color.hold"), false);
  assert.equal(source.includes("opacity"), false);
  assert.equal(source.includes("translateY"), false);
  assert.equal(source.includes("borderRadius"), false);
  assert.equal(source.includes("@react-three"), false);
  assert.equal(source.includes("space-onelongtake"), false);
  assert.equal(source.includes("DeviceFrame"), false);
  assert.equal(motion.includes("from \"../../motion/stagger.ts\""), true);
  assert.equal(motion.includes("interpolate"), false);
  assert.equal(motion.includes("#"), false);
  for (const value of Object.values(tokens.color)) {
    assert.equal(source.includes(value), false);
    assert.equal(motion.includes(value), false);
  }
});
