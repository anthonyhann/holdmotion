import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
import {test} from "node:test";
import {cardTemplateIdSchema} from "../content/schemas.ts";
import {AMBIENT_LOOP_FRAMES} from "../content/timing.ts";
import {tokens} from "../tokens.ts";
import {
  AMBIENT_CLOCK,
  AMBIENT_FIELD,
  AMBIENT_MOTION,
  ambientDrift,
  ambientMarks,
  ambientPhase,
  type AmbientMark,
} from "./ambient.ts";

const period = AMBIENT_CLOCK.periodFrames;
const width = tokens.width;
const height = tokens.height - tokens.safe.bottom;

const markKey = (marks: AmbientMark[]) =>
  marks
    .map((mark) => `${mark.x.toFixed(6)},${mark.y.toFixed(6)}`)
    .sort()
    .join("|");

test("phase-drift joins at the period and does not treat other phases as a hold", () => {
  assert.equal(AMBIENT_MOTION, "phase-drift");
  assert.equal(AMBIENT_LOOP_FRAMES, period * 2);
  assert.equal(ambientPhase(0), 0);
  assert.equal(ambientPhase(period), 0);
  assert.equal(ambientPhase(period * 2), 0);
  assert.equal(ambientDrift(0), 0);
  assert.equal(ambientDrift(period), 0);
  assert.equal(ambientDrift(period * 2), 0);
  assert.equal(ambientDrift(period / 2), AMBIENT_FIELD.cell / 2);
  assert.equal(ambientPhase(30), ambientPhase(30 + period));
  assert.equal(ambientDrift(30), ambientDrift(120));
  assert.equal(ambientDrift(60), ambientDrift(150));
  assert.notEqual(ambientPhase(0), ambientPhase(30));
  assert.notEqual(ambientPhase(30), ambientPhase(60));
  assert.notEqual(ambientPhase(0), ambientPhase(60));
  assert.notEqual(ambientDrift(0), ambientDrift(150));
  assert.notEqual(ambientPhase(0), ambientPhase(150));
});

test("the same phase draws the same marks, and a different phase does not", () => {
  const at = (frame: number) => markKey(ambientMarks(frame, width, height));
  assert.equal(at(0), at(period));
  assert.equal(at(0), at(period * 2));
  assert.equal(at(30), at(120));
  assert.equal(at(60), at(150));
  assert.notEqual(at(0), at(30));
  assert.notEqual(at(30), at(60));
  assert.notEqual(at(60), at(90));
  assert.notEqual(at(0), at(150));
  assert.notEqual(at(30), at(150));
});

test("drift steps evenly, then wraps by one cell", () => {
  const step = ambientDrift(1) - ambientDrift(0);
  assert.ok(step > 0);
  assert.ok(Math.abs(step - AMBIENT_FIELD.cell / period) < 1e-9);
  for (let frame = 1; frame < period; frame += 1) {
    const delta = ambientDrift(frame) - ambientDrift(frame - 1);
    assert.ok(Math.abs(delta - step) < 1e-9, `frame ${frame}`);
    assert.ok(ambientDrift(frame) > 0);
    assert.ok(ambientDrift(frame) < AMBIENT_FIELD.cell);
  }
  const beforeSeam = ambientDrift(period - 1);
  assert.ok(Math.abs(beforeSeam + step - AMBIENT_FIELD.cell) < 1e-6);
  assert.equal(ambientDrift(period), 0);
});

test("bad ambient inputs are rejected", () => {
  assert.throws(() => ambientPhase(-1), /frame/);
  assert.throws(() => ambientPhase(1.5), /frame/);
  assert.throws(() => ambientDrift(0, 0), /span/);
  assert.throws(() => ambientPhase(0, 0), /period/);
  assert.throws(() => ambientMarks(0, 0, height), /width/);
  assert.throws(() => ambientMarks(-1, width, height), /frame/);
});

test("AmbientLoop is not a hard-cut card and is not wired into earlier templates", () => {
  assert.equal(cardTemplateIdSchema.safeParse("AmbientLoop").success, false);
  assert.equal(cardTemplateIdSchema.safeParse("title-lock").success, true);
  const untouched = [
    "src/components/TypeLockup.tsx",
    "src/components/TypewriterLine.tsx",
    "src/components/MaskReveal.tsx",
    "src/components/StaggerList.tsx",
    "src/components/MotionPresets.tsx",
    "src/templates/promo-sequence/PromoSequence.tsx",
    "src/templates/intro-open/IntroOpen.tsx",
    "src/templates/ui-feature-walk/UiFeatureWalk.tsx",
    "src/templates/space-onelongtake/keys.ts",
  ];
  for (const file of untouched) {
    const source = readFileSync(file, "utf8");
    assert.equal(source.includes("AmbientLoop"), false, file);
    assert.equal(source.includes("ambientDrift"), false, file);
    assert.equal(source.includes("phase-drift"), false, file);
  }
  const field = readFileSync("src/components/AmbientLoop.tsx", "utf8");
  assert.equal(field.includes("useCurrentFrame"), true);
  assert.equal(field.includes("useFrame("), false);
  assert.equal(field.includes("@react-three/fiber"), false);
  assert.equal(field.includes("from \"three\""), false);
  assert.equal(field.includes("Math.random"), false);
  assert.equal(field.includes("tokens.color.hold"), false);
  const motion = readFileSync("src/motion/ambient.ts", "utf8");
  assert.equal(motion.includes("Math.random"), false);
});
