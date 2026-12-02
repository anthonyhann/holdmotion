import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
import path from "node:path";
import {test} from "node:test";
import {interpolate} from "remotion";
import {
  promoSequenceDefaults,
  promoSequenceReleaseDefaults,
} from "../content/defaults.ts";
import {PROMO_SEQUENCE_FRAMES} from "../content/timing.ts";
import {
  PROMO_MARK,
  STAGGER_BEAT,
  beatMark,
  beatShift,
  beatVisible,
  enterAt,
  settledAt,
} from "./stagger.ts";

const root = process.cwd();

test("beats are ordered and the move finishes before the next one starts", () => {
  assert.equal(enterAt(0), STAGGER_BEAT.firstEnter);
  assert.equal(settledAt(0), enterAt(0) + STAGGER_BEAT.enterFrames);
  assert.ok(STAGGER_BEAT.gap > STAGGER_BEAT.enterFrames);
  for (const index of [0, 1]) {
    assert.ok(settledAt(index) < enterAt(index + 1));
  }
  assert.equal(settledAt(2), 90);
  assert.ok(PROMO_SEQUENCE_FRAMES - settledAt(2) >= 45);
});

test("a settled beat stays at rest", () => {
  for (const index of [0, 1, 2]) {
    assert.equal(beatVisible(enterAt(index) - 1, index), false);
    assert.equal(beatVisible(enterAt(index), index), true);
    assert.equal(beatShift(enterAt(index), index), -STAGGER_BEAT.travel);
    assert.ok(beatShift(enterAt(index) + 1, index) < 0);
    assert.equal(beatShift(settledAt(index), index), 0);
    assert.equal(beatShift(settledAt(index) + 40, index), 0);
    assert.equal(beatMark(enterAt(index) - 1, index, PROMO_MARK.features), 0);
    assert.equal(beatMark(settledAt(index), index, PROMO_MARK.features), PROMO_MARK.features);
    assert.equal(beatMark(settledAt(index) + 40, index, PROMO_MARK.release), PROMO_MARK.release);
  }
});

test("the official clamp keeps a settled interpolate from drifting", () => {
  const frame = settledAt(0) + 60;
  const shift = interpolate(
    frame,
    [enterAt(0), settledAt(0)],
    [-STAGGER_BEAT.travel, 0],
    {
      easing: (t: number) => 1 - (1 - t) ** 3,
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    },
  );
  assert.equal(shift, 0);
  assert.equal(beatShift(frame, 0), 0);
});

test("the two promo marks are different widths inside the text column", () => {
  assert.notEqual(PROMO_MARK.features, PROMO_MARK.release);
  assert.ok(PROMO_MARK.release < 760);
  assert.ok(PROMO_MARK.features > 0);
  const mid = enterAt(0) + Math.floor(STAGGER_BEAT.enterFrames / 2);
  const width = beatMark(mid, 0, PROMO_MARK.release);
  assert.ok(width > 0);
  assert.ok(width < PROMO_MARK.release);
});

test("bad beat inputs are rejected", () => {
  assert.throws(() => enterAt(-1));
  assert.throws(() => beatMark(0, 0, 0));
});

test("the two rhythm demos are different sentences on the same skeleton", () => {
  assert.equal(promoSequenceDefaults.rhythm, "features");
  assert.equal(promoSequenceReleaseDefaults.rhythm, "release");
  assert.notEqual(promoSequenceDefaults.title, promoSequenceReleaseDefaults.title);
  assert.equal(promoSequenceDefaults.points.length, 3);
  assert.equal(promoSequenceReleaseDefaults.points.length, 3);
  assert.equal(promoSequenceDefaults.gloss.includes("按拍"), true);
  assert.equal(promoSequenceReleaseDefaults.gloss.includes("发布"), true);
});

test("the beat math is interpolate, and the list does not tint the index", () => {
  const motion = readFileSync(path.join(root, "src/motion/stagger.ts"), "utf8");
  assert.equal(motion.includes("interpolate"), true);
  assert.equal(motion.includes("from \"remotion\""), true);
  const source = readFileSync(
    path.join(root, "src/components/StaggerList.tsx"),
    "utf8",
  );
  assert.equal(source.includes("useCurrentFrame"), true);
  assert.equal(source.includes("translateY"), false);
  assert.equal(source.includes("opacity"), false);
  assert.equal(source.includes(".hold"), false);
  assert.equal(source.includes("tokens.color.quiet"), true);
  assert.equal(source.includes("tokens.color.glint"), true);
  assert.equal(source.includes("tokens.color.line"), true);
});

test("promo-sequence stays a flat template", () => {
  const source = readFileSync(
    path.join(root, "src/templates/promo-sequence/PromoSequence.tsx"),
    "utf8",
  );
  assert.equal(source.includes("space-onelongtake"), false);
  assert.equal(source.includes("@react-three"), false);
  assert.equal(source.includes("motion={false}"), true);
});
