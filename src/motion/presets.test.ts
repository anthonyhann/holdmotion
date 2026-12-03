import assert from "node:assert/strict";
import {test} from "node:test";
import {MOTION_PRESETS_FRAMES} from "../content/timing.ts";
import {cardTemplateIdSchema} from "../content/schemas.ts";
import {anticipate, overshoot} from "./continuity.ts";
import {
  PRESET_CLOCK,
  PRESET_MOTION,
  PRESET_TRACK,
  presetOffset,
  presetResting,
  presetSettledFrame,
  presetTrail,
  type MotionPresetName,
} from "./presets.ts";

const names = ["anticipate", "follow", "overshoot"] as const;
const from = 0;
const to = 480;

test("each preset settles, then the hold is long enough to read", () => {
  assert.equal(PRESET_MOTION.anticipate, "wind-back");
  assert.equal(PRESET_MOTION.follow, "trail-settle");
  assert.equal(PRESET_MOTION.overshoot, "past-return");
  for (const preset of names) {
    assert.equal(presetSettledFrame(preset, 0), 54);
    assert.equal(presetResting(preset, 53, 0), false);
    assert.equal(presetResting(preset, 54, 0), true);
    assert.equal(presetOffset(preset, 0, from, to, 0), from);
    assert.equal(presetOffset(preset, 54, from, to, 0), to);
    assert.equal(presetOffset(preset, 150, from, to, 0), to);
    assert.equal(presetTrail(preset, 54, from, to, 0), to);
    assert.equal(presetTrail(preset, 180, from, to, 0), to);
    assert.ok(MOTION_PRESETS_FRAMES - presetSettledFrame(preset, 0) >= 45);
  }
  assert.equal(
    PRESET_CLOCK.windFrames + PRESET_CLOCK.travelFrames,
    PRESET_CLOCK.leadFrames + PRESET_CLOCK.trailFrames,
  );
  assert.equal(
    PRESET_CLOCK.leadFrames + PRESET_CLOCK.trailFrames,
    PRESET_CLOCK.passFrames + PRESET_CLOCK.returnFrames,
  );
});

test("wind-back pulls opposite the travel, then lands on the rest value", () => {
  const pulled = anticipate(from, to, PRESET_CLOCK.windRatio);
  assert.ok(pulled < from);
  assert.equal(presetOffset("anticipate", 18, from, to, 0), pulled);
  const midWind = presetOffset("anticipate", 12, from, to, 0);
  assert.ok(midWind < from);
  assert.ok(midWind > pulled);
  const traveling = presetOffset("anticipate", 36, from, to, 0);
  assert.ok(traveling > from);
  assert.ok(traveling < to);
  assert.equal(presetTrail("anticipate", 12, from, to, 0), midWind);
});

test("trail-settle lets the lead stop while the trail is still coming", () => {
  assert.equal(presetOffset("follow", 36, from, to, 0), to);
  const trailing = presetTrail("follow", 36, from, to, 0);
  assert.ok(trailing > from);
  assert.ok(trailing < to);
  assert.equal(presetTrail("follow", 18, from, to, 0), from);
  assert.ok(presetOffset("follow", 18, from, to, 0) > from);
  assert.equal(presetTrail("follow", 0, from, to, 0), from);
});

test("past-return crosses the rest value, then comes back", () => {
  const past = overshoot(from, to, PRESET_CLOCK.passRatio);
  assert.ok(past > to);
  assert.equal(presetOffset("overshoot", 36, from, to, 0), past);
  const going = presetOffset("overshoot", 12, from, to, 0);
  assert.ok(going > from);
  assert.ok(going < to);
  const coming = presetOffset("overshoot", 48, from, to, 0);
  assert.ok(coming < past);
  assert.ok(coming > to);
  assert.equal(presetTrail("overshoot", 36, from, to, 0), past);
});

test("the same frame does not put the three presets on the same value", () => {
  const at = (preset: MotionPresetName) => presetOffset(preset, 36, from, to, 0);
  assert.notEqual(at("anticipate"), at("follow"));
  assert.notEqual(at("follow"), at("overshoot"));
  assert.notEqual(at("anticipate"), at("overshoot"));
  assert.ok(at("overshoot") > to);
  assert.ok(at("anticipate") < to);
  assert.equal(at("follow"), to);
});

test("a reversed span still winds back and still passes the rest value", () => {
  const high = 200;
  const low = 80;
  const pulled = presetOffset("anticipate", 18, high, low, 0);
  assert.ok(pulled > high);
  const past = presetOffset("overshoot", 36, high, low, 0);
  assert.ok(past < low);
  assert.equal(presetOffset("anticipate", 54, high, low, 0), low);
  assert.equal(presetOffset("overshoot", 54, high, low, 0), low);
});

test("the proof mark stays inside the column, including the wind and the pass", () => {
  const origin = PRESET_TRACK.from;
  const rest = origin + PRESET_TRACK.span;
  const half = PRESET_TRACK.bar / 2;
  for (const preset of names) {
    for (let frame = 0; frame <= MOTION_PRESETS_FRAMES; frame += 1) {
      for (const x of [
        presetOffset(preset, frame, origin, rest, 0),
        presetTrail(preset, frame, origin, rest, 0),
      ]) {
        assert.ok(
          x - half >= 0 && x + half <= PRESET_TRACK.width,
          `${preset} frame ${frame} at ${x}`,
        );
      }
    }
  }
});

test("a later start waits, a zero span stays put, and bad numbers throw", () => {
  assert.equal(presetOffset("anticipate", 10, from, to, 10), from);
  assert.equal(presetSettledFrame("overshoot", 10), 64);
  assert.equal(presetOffset("overshoot", 64, from, to, 10), to);
  assert.equal(presetOffset("follow", 20, 40, 40, 0), 40);
  assert.equal(presetTrail("follow", 20, 40, 40, 0), 40);
  assert.throws(() => presetSettledFrame("anticipate", -1), /startFrame/);
  assert.throws(() => presetOffset("anticipate", 1.5, from, to, 0), /frame/);
  assert.throws(() => presetOffset("anticipate", 0, Number.NaN, to, 0), /finite/);
  assert.throws(
    () => presetOffset("bounce" as MotionPresetName, 0, from, to, 0),
    /preset/,
  );
});

test("MotionPresets is not a hard-cut card", () => {
  assert.equal(cardTemplateIdSchema.safeParse("MotionPresets").success, false);
  assert.equal(cardTemplateIdSchema.safeParse("title-lock").success, true);
});
