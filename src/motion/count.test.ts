import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
import path from "node:path";
import {test} from "node:test";
import {countUpDefaults} from "../content/defaults.ts";
import {cardTemplateIdSchema, countUpSchema} from "../content/schemas.ts";
import {COUNT_UP_FRAMES} from "../content/timing.ts";
import {tokens} from "../tokens.ts";
import {
  COUNT_CLOCK,
  COUNT_MOTION,
  assertCountCopy,
  assertCountSource,
  countAt,
  countSettledAt,
  countSlots,
} from "./count.ts";

const root = process.cwd();
const from = tokens.type.eyebrow;
const to = tokens.type.hero;
const settled = countSettledAt();

test("count-settle starts at from, lands on to, and then holds", () => {
  assert.equal(COUNT_MOTION, "count-settle");
  assert.equal(COUNT_CLOCK.countFrames, 48);
  assert.equal(settled, 48);
  assert.equal(COUNT_UP_FRAMES - settled > 45, true);
  assert.equal(countAt(0, from, to), from);
  assert.equal(countAt(settled, from, to), to);
  assert.equal(countAt(settled + 1, from, to), to);
  assert.equal(countAt(150, from, to), to);
  assert.equal(countAt(COUNT_UP_FRAMES - 1, from, to), to);
  assert.notEqual(countAt(12, from, to), from);
  assert.notEqual(countAt(12, from, to), to);
  assert.equal(countAt(12, from, to), 76);
});

test("the count is monotonic and stays inside the endpoints", () => {
  let previous = countAt(0, from, to);
  for (let frame = 1; frame <= settled; frame += 1) {
    const value = countAt(frame, from, to);
    assert.ok(value >= previous, `frame ${frame}`);
    assert.ok(value >= from && value <= to);
    previous = value;
  }
  let downward = countAt(0, to, from);
  for (let frame = 1; frame <= settled; frame += 1) {
    const value = countAt(frame, to, from);
    assert.ok(value <= downward, `down frame ${frame}`);
    assert.ok(value <= to && value >= from);
    downward = value;
  }
  assert.equal(countAt(settled, to, from), from);
});

test("a later start still holds the start value, then the end value", () => {
  const start = 18;
  assert.equal(countAt(0, from, to, start), from);
  assert.equal(countAt(start, from, to, start), from);
  assert.equal(countAt(countSettledAt(start), from, to, start), to);
  assert.notEqual(countAt(start + 12, from, to, start), from);
});

test("digit columns cover both endpoints", () => {
  assert.equal(countSlots(15, 120), 3);
  assert.equal(countSlots(-2, 8), 2);
  assert.equal(countSlots(120, 15), 3);
});

test("bad count inputs are rejected", () => {
  assert.throws(() => countAt(-1, from, to), /frame/);
  assert.throws(() => countAt(1.5, from, to), /frame/);
  assert.throws(() => countAt(0, 1.2, to), /from/);
  assert.throws(() => countAt(0, from, to, -1), /startFrame/);
  assert.throws(() => countAt(0, 15, 15), /differ/);
  assert.throws(() => countSlots(4, 4), /differ/);
  assert.throws(() => assertCountSource("未写来源"), /出处/);
  assert.throws(() => assertCountSource("出处：2024"), /another number/);
  assert.throws(() => assertCountSource("出处：完成率%"), /another number/);
  assert.throws(() => assertCountCopy("增长 8", "label"), /unsourced/);
  assert.throws(() => assertCountCopy("", "label"), /empty/);
  assert.doesNotThrow(() => assertCountSource("出处：src/tokens.ts 的 type"));
});

test("the shipped count is the type ramp, and unsourced props fail", () => {
  assert.equal(countUpDefaults.from, tokens.type.eyebrow);
  assert.equal(countUpDefaults.to, tokens.type.hero);
  assert.equal(countUpDefaults.source.includes("出处"), true);
  assert.equal(countUpSchema.safeParse(countUpDefaults).success, true);
  assert.equal(
    countUpSchema.safeParse({...countUpDefaults, source: "未写来源"}).success,
    false,
  );
  assert.equal(
    countUpSchema.safeParse({...countUpDefaults, gloss: "计到 120"}).success,
    false,
  );
  assert.equal(
    countUpSchema.safeParse({...countUpDefaults, from: 15, to: 15}).success,
    false,
  );
  assert.equal(
    countUpSchema.safeParse({...countUpDefaults, index: "01"}).success,
    false,
  );
  assert.equal(
    countUpSchema.safeParse({...countUpDefaults, ring: true}).success,
    false,
  );
  assert.equal(cardTemplateIdSchema.safeParse("CountUp").success, false);
});

test("CountUp is not a hard-cut card and is not wired into earlier pictures", () => {
  const untouched = [
    "src/components/TypeLockup.tsx",
    "src/components/TypewriterLine.tsx",
    "src/components/MaskReveal.tsx",
    "src/components/StaggerList.tsx",
    "src/components/MotionPresets.tsx",
    "src/components/AmbientLoop.tsx",
    "src/templates/data-compare/DataCompare.tsx",
    "src/templates/diagram-explain/DiagramExplain.tsx",
    "src/templates/promo-sequence/PromoSequence.tsx",
    "src/templates/intro-open/IntroOpen.tsx",
    "src/templates/ui-feature-walk/UiFeatureWalk.tsx",
    "src/templates/space-onelongtake/keys.ts",
  ];
  for (const file of untouched) {
    const source = readFileSync(path.join(root, file), "utf8");
    assert.equal(source.includes("CountUp"), false, file);
    assert.equal(source.includes("countAt"), false, file);
    assert.equal(source.includes("count-settle"), false, file);
  }
  const component = readFileSync(path.join(root, "src/components/CountUp.tsx"), "utf8");
  assert.equal(component.includes("useCurrentFrame"), true);
  assert.equal(component.includes("useFrame("), false);
  assert.equal(component.includes("@react-three"), false);
  assert.equal(component.includes("from \"three\""), false);
  assert.equal(component.includes("Math.random"), false);
  assert.equal(component.includes("tokens.color.hold"), false);
  assert.equal(component.includes("opacity"), false);
  assert.equal(component.includes("translateY"), false);
  assert.equal(component.includes("translateX"), false);
  assert.equal(component.includes("%"), false);
  const preview = readFileSync(path.join(root, "src/previews/CountUpPreview.tsx"), "utf8");
  assert.equal(preview.includes("TypeLockup"), true);
  assert.equal(preview.includes("motion={false}"), true);
  assert.equal(preview.includes("useFrame("), false);
  assert.equal(preview.includes("opacity"), false);
  assert.equal(preview.includes("translateY"), false);
  const motion = readFileSync(path.join(root, "src/motion/count.ts"), "utf8");
  assert.equal(motion.includes("Math.random"), false);
  assert.equal(motion.includes("useFrame("), false);
});
