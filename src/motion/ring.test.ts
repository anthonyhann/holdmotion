import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
import path from "node:path";
import {test} from "node:test";
import {ringPercentDefaults} from "../content/defaults.ts";
import {cardTemplateIdSchema, ringPercentSchema} from "../content/schemas.ts";
import {RING_PERCENT_FRAMES} from "../content/timing.ts";
import {tokens} from "../tokens.ts";
import {COUNT_CLOCK} from "./count.ts";
import {
  RING_CLOCK,
  RING_MOTION,
  assertRingPercent,
  insetPercent,
  ringAt,
  ringDashOffset,
  ringFraction,
  ringSettledAt,
  ringSlots,
} from "./ring.ts";

const root = process.cwd();
const percent = insetPercent(tokens.safe.top, tokens.safe.bottom);
const settled = ringSettledAt();

test("ring-settle starts empty, lands on the sourced percent, and then holds", () => {
  assert.equal(RING_MOTION, "ring-settle");
  assert.equal(RING_CLOCK.fillFrames, 48);
  assert.equal(RING_CLOCK.fillFrames, COUNT_CLOCK.countFrames);
  assert.equal(settled, 48);
  assert.equal(RING_PERCENT_FRAMES - settled > 45, true);
  assert.equal(percent, 60);
  assert.equal(ringAt(0, percent), 0);
  assert.equal(ringAt(12, percent), 35);
  assert.equal(ringAt(settled, percent), percent);
  assert.equal(ringAt(settled + 1, percent), percent);
  assert.equal(ringAt(150, percent), percent);
  assert.equal(ringAt(RING_PERCENT_FRAMES - 1, percent), percent);
  assert.notEqual(ringAt(12, percent), 0);
  assert.notEqual(ringAt(12, percent), percent);
});

test("the arc is that integer's share of the circle, and it only grows", () => {
  assert.equal(ringFraction(0), 0);
  assert.equal(ringFraction(35), 0.35);
  assert.equal(ringFraction(60), 0.6);
  assert.equal(ringDashOffset(0) > ringDashOffset(35), true);
  assert.equal(ringDashOffset(35) > ringDashOffset(60), true);
  assert.equal(ringDashOffset(60), ringDashOffset(ringAt(150, percent)));
  let previous = ringAt(0, percent);
  for (let frame = 1; frame <= settled; frame += 1) {
    const value = ringAt(frame, percent);
    assert.ok(value >= previous, `frame ${frame}`);
    assert.ok(value >= 0 && value <= percent);
    previous = value;
  }
});

test("a later start still holds empty, then the end percent", () => {
  const start = 18;
  assert.equal(ringAt(0, percent, start), 0);
  assert.equal(ringAt(start, percent, start), 0);
  assert.equal(ringAt(ringSettledAt(start), percent, start), percent);
  assert.equal(ringAt(start + 12, percent, start), 35);
});

test("digit columns cover 0 and the end percent", () => {
  assert.equal(ringSlots(60), 2);
  assert.equal(ringSlots(7), 1);
  assert.equal(ringSlots(100), 3);
});

test("the shipped percent is the bottom inset's share of the vertical insets", () => {
  assert.equal(tokens.safe.top + tokens.safe.bottom, 240);
  assert.equal((tokens.safe.bottom * 100) % 240, 0);
  assert.equal(insetPercent(96, 144), 60);
  assert.equal(ringPercentDefaults.percent, percent);
  assert.throws(() => insetPercent(1, 2), /integer percent/);
  assert.throws(() => insetPercent(0, 144), /top inset/);
});

test("bad ring inputs are rejected", () => {
  assert.throws(() => ringAt(-1, percent), /frame/);
  assert.throws(() => ringAt(0, 0), /percent/);
  assert.throws(() => ringAt(0, 101), /percent/);
  assert.throws(() => ringAt(0, 1.5), /percent/);
  assert.throws(() => ringAt(0, percent, -1), /startFrame/);
  assert.throws(() => ringFraction(-1), /ring value/);
  assert.throws(() => ringFraction(1.2), /ring value/);
  assert.throws(() => assertRingPercent(0), /percent/);
  assert.throws(() => ringSlots(0), /percent/);
});

test("the shipped ring is one sourced percent, and extras fail", () => {
  assert.equal(ringPercentDefaults.source.includes("出处"), true);
  assert.equal(ringPercentSchema.safeParse(ringPercentDefaults).success, true);
  assert.equal(
    ringPercentSchema.safeParse({...ringPercentDefaults, source: "未写来源"}).success,
    false,
  );
  assert.equal(
    ringPercentSchema.safeParse({...ringPercentDefaults, gloss: "份额 60"}).success,
    false,
  );
  assert.equal(
    ringPercentSchema.safeParse({...ringPercentDefaults, source: "出处：60"}).success,
    false,
  );
  assert.equal(
    ringPercentSchema.safeParse({...ringPercentDefaults, percent: 0}).success,
    false,
  );
  assert.equal(
    ringPercentSchema.safeParse({...ringPercentDefaults, percent: 101}).success,
    false,
  );
  assert.equal(
    ringPercentSchema.safeParse({...ringPercentDefaults, index: "01"}).success,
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
  assert.equal(
    ringPercentSchema.safeParse({...ringPercentDefaults, bar: true}).success,
    false,
  );
  assert.equal(cardTemplateIdSchema.safeParse("RingPercent").success, false);
});

test("RingPercent is not a hard-cut card and is not wired into earlier pictures", () => {
  const untouched = [
    "src/components/CountUp.tsx",
    "src/components/TypeLockup.tsx",
    "src/components/TypewriterLine.tsx",
    "src/components/MaskReveal.tsx",
    "src/components/StaggerList.tsx",
    "src/components/MotionPresets.tsx",
    "src/components/AmbientLoop.tsx",
    "src/components/DeviceFrame.tsx",
    "src/components/PlanarCamera.tsx",
    "src/components/IconStagger.tsx",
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
    assert.equal(source.includes("ring-settle"), false, file);
    assert.equal(source.includes("ringAt"), false, file);
  }
  const component = readFileSync(path.join(root, "src/components/RingPercent.tsx"), "utf8");
  assert.equal(component.includes("useCurrentFrame"), true);
  assert.equal(component.includes("useFrame("), false);
  assert.equal(component.includes("@react-three"), false);
  assert.equal(component.includes("from \"three\""), false);
  assert.equal(component.includes("Math.random"), false);
  assert.equal(component.includes("tokens.color.hold"), false);
  assert.equal(component.includes("opacity"), false);
  assert.equal(component.includes("translateY"), false);
  assert.equal(component.includes("translateX"), false);
  assert.equal(component.includes("from \"../components/CountUp\""), false);
  assert.equal(component.includes("<CountUp"), false);
  assert.equal(component.includes("MotionPresets"), false);
  assert.equal(component.includes("linear-gradient"), false);
  assert.equal(component.includes("strokeLinecap=\"butt\""), true);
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
  assert.equal(motion.includes("countAt"), true);
  assert.equal(motion.includes("Math.random"), false);
  assert.equal(motion.includes("useFrame("), false);
  assert.equal(motion.includes("@react-three"), false);
});
