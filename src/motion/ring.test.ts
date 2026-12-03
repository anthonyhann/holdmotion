import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
import path from "node:path";
import {test} from "node:test";
import {ringPercentDefaults} from "../content/defaults.ts";
import {cardTemplateIdSchema, ringPercentSchema} from "../content/schemas.ts";
import {RING_PERCENT_FRAMES, SAFE_FRAME_FRAMES} from "../content/timing.ts";
import {COUNT_CLOCK} from "./count.ts";
import {
  RING_CLOCK,
  RING_MOTION,
  RING_SIZE,
  RING_STROKE,
  arcLength,
  assertRingCopy,
  assertRingSource,
  percentAt,
  percentSlots,
  ringCircumference,
  ringOffset,
  ringRadius,
  ringSettledAt,
  ringShare,
} from "./ring.ts";

const root = process.cwd();
const to = ringShare();
const settled = ringSettledAt();

test("arc-settle starts empty, lands on the share, and then holds", () => {
  assert.equal(RING_MOTION, "arc-settle");
  assert.equal(RING_CLOCK.sweepFrames, 48);
  assert.equal(settled, 48);
  assert.equal(RING_PERCENT_FRAMES - settled > 45, true);
  assert.equal(to, (COUNT_CLOCK.countFrames * 100) / SAFE_FRAME_FRAMES);
  assert.equal(to, 80);
  assert.equal(percentAt(0, to), 0);
  assert.equal(percentAt(settled, to), to);
  assert.equal(percentAt(settled + 1, to), to);
  assert.equal(percentAt(150, to), to);
  assert.equal(percentAt(RING_PERCENT_FRAMES - 1, to), to);
  assert.notEqual(percentAt(12, to), 0);
  assert.notEqual(percentAt(12, to), to);
  assert.equal(percentAt(12, to), 46);
});

test("the sweep is monotonic and stays inside 0 and the end", () => {
  let previous = percentAt(0, to);
  for (let frame = 1; frame <= settled; frame += 1) {
    const value = percentAt(frame, to);
    assert.ok(value >= previous, `frame ${frame}`);
    assert.ok(value >= 0 && value <= to);
    previous = value;
  }
  assert.equal(percentAt(settled, 100), 100);
  const mid = percentAt(12, 100);
  assert.ok(mid > 0 && mid < 100);
});

test("a later start still holds empty, then the end percent", () => {
  const start = 18;
  assert.equal(percentAt(0, to, start), 0);
  assert.equal(percentAt(start, to, start), 0);
  assert.equal(percentAt(ringSettledAt(start), to, start), to);
  assert.notEqual(percentAt(start + 12, to, start), 0);
});

test("the ring box does not travel, and the arc matches the percent", () => {
  assert.equal(RING_SIZE, 280);
  assert.equal(RING_STROKE, 8);
  assert.equal(ringRadius(), (RING_SIZE - RING_STROKE) / 2);
  assert.equal(arcLength(0), 0);
  assert.equal(arcLength(to), ringCircumference() * (to / 100));
  assert.equal(arcLength(100), ringCircumference());
  assert.equal(percentSlots(to), 2);
  assert.equal(percentSlots(100), 3);
  for (const frame of [0, 12, 48, 150, RING_PERCENT_FRAMES - 1]) {
    assert.equal(ringOffset(frame), 0);
  }
});

test("bad ring inputs are rejected", () => {
  assert.throws(() => percentAt(-1, to), /frame/);
  assert.throws(() => percentAt(1.5, to), /frame/);
  assert.throws(() => percentAt(0, 0), /to/);
  assert.throws(() => percentAt(0, 101), /to/);
  assert.throws(() => percentAt(0, 80.5), /to/);
  assert.throws(() => percentAt(0, to, -1), /startFrame/);
  assert.throws(() => arcLength(-1), /shown/);
  assert.throws(() => arcLength(101), /shown/);
  assert.throws(() => ringOffset(-1), /frame/);
  assert.throws(() => assertRingSource("未写来源"), /出处/);
  assert.throws(() => assertRingSource("出处：2024"), /another number/);
  assert.throws(() => assertRingSource("出处：完成率%"), /another number/);
  assert.throws(() => assertRingCopy("增长 8", "label"), /unsourced/);
  assert.throws(() => assertRingCopy("份额%", "label"), /unsourced/);
  assert.throws(() => assertRingCopy("", "label"), /empty/);
  assert.doesNotThrow(() => assertRingSource("出处：count.ts 与 timing.ts"));
});

test("the shipped ring is the clock share, and other shapes fail", () => {
  assert.equal(ringPercentDefaults.to, to);
  assert.equal(ringPercentDefaults.source.includes("出处"), true);
  assert.equal(ringPercentSchema.safeParse(ringPercentDefaults).success, true);
  assert.equal(
    ringPercentSchema.safeParse({...ringPercentDefaults, source: "未写来源"}).success,
    false,
  );
  assert.equal(
    ringPercentSchema.safeParse({...ringPercentDefaults, gloss: "只计 80"}).success,
    false,
  );
  assert.equal(
    ringPercentSchema.safeParse({...ringPercentDefaults, to: 0}).success,
    false,
  );
  assert.equal(
    ringPercentSchema.safeParse({...ringPercentDefaults, to: 120}).success,
    false,
  );
  assert.equal(
    ringPercentSchema.safeParse({...ringPercentDefaults, index: "01"}).success,
    false,
  );
  assert.equal(
    ringPercentSchema.safeParse({...ringPercentDefaults, from: 0}).success,
    false,
  );
  assert.equal(
    ringPercentSchema.safeParse({...ringPercentDefaults, bar: true}).success,
    false,
  );
  assert.equal(
    ringPercentSchema.safeParse({...ringPercentDefaults, calendar: true}).success,
    false,
  );
  assert.equal(
    ringPercentSchema.safeParse({...ringPercentDefaults, formula: true}).success,
    false,
  );
  assert.equal(cardTemplateIdSchema.safeParse("RingPercent").success, false);
});

test("RingPercent is not a hard-cut card and is not wired into earlier pictures", () => {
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
    "src/components/DeviceFrame.tsx",
    "src/templates/data-compare/DataCompare.tsx",
    "src/templates/diagram-explain/DiagramExplain.tsx",
    "src/templates/promo-sequence/PromoSequence.tsx",
    "src/templates/intro-open/IntroOpen.tsx",
    "src/templates/ui-feature-walk/UiFeatureWalk.tsx",
    "src/templates/page-scroll/PageScroll.tsx",
    "src/templates/scroll-camera/ScrollCamera.tsx",
    "src/templates/space-onelongtake/keys.ts",
  ];
  for (const file of untouched) {
    const source = readFileSync(path.join(root, file), "utf8");
    assert.equal(source.includes("RingPercent"), false, file);
    assert.equal(source.includes("percentAt"), false, file);
    assert.equal(source.includes("arc-settle"), false, file);
    assert.equal(source.includes("arcLength"), false, file);
  }
  const component = readFileSync(
    path.join(root, "src/components/RingPercent.tsx"),
    "utf8",
  );
  assert.equal(component.includes("useCurrentFrame"), true);
  assert.equal(component.includes("useFrame("), false);
  assert.equal(component.includes("@react-three"), false);
  assert.equal(component.includes("from \"three\""), false);
  assert.equal(component.includes("Math.random"), false);
  assert.equal(component.includes("tokens.color.hold"), false);
  assert.equal(component.includes("opacity"), false);
  assert.equal(component.includes("translateY"), false);
  assert.equal(component.includes("translateX"), false);
  assert.equal(component.includes("strokeLinecap=\"butt\""), true);
  assert.equal(component.includes("strokeLinecap=\"round\""), false);
  assert.equal(component.includes("%"), true);
  const count = readFileSync(path.join(root, "src/components/CountUp.tsx"), "utf8");
  assert.equal(count.includes("%"), false);
  assert.equal(count.includes("RingPercent"), false);
  const preview = readFileSync(
    path.join(root, "src/previews/RingPercentPreview.tsx"),
    "utf8",
  );
  assert.equal(preview.includes("TypeLockup"), true);
  assert.equal(preview.includes("motion={false}"), true);
  assert.equal(preview.includes("useFrame("), false);
  assert.equal(preview.includes("opacity"), false);
  assert.equal(preview.includes("translateY"), false);
  const motion = readFileSync(path.join(root, "src/motion/ring.ts"), "utf8");
  assert.equal(motion.includes("Math.random"), false);
  assert.equal(motion.includes("useFrame("), false);
});
