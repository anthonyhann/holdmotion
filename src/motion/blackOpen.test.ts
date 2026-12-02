import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
import path from "node:path";
import {test} from "node:test";
import {interpolate, spring} from "remotion";
import {introOpenDefaults, introOpenIdentDefaults} from "../content/defaults.ts";
import {chapterBumperSchema, introOpenSchema} from "../content/schemas.ts";
import {INTRO_OPEN_FRAMES} from "../content/timing.ts";
import {BLACK_OPEN, blackOpenHolds} from "./blackOpen.ts";
import {LOCK_SPRING} from "./lockShift.ts";

const root = process.cwd();

/** Mirrors lockShift. TRAVEL stays 72, the value already in that file. */
const lockX = (frame: number) => {
  const progress = spring({
    frame,
    fps: 30,
    config: LOCK_SPRING,
  });
  const raw = interpolate(progress, [0, 1], [-72, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "extend",
  });
  return Math.abs(progress - 1) < 0.001 ? 0 : Math.round(raw);
};

test("the black open holds, then the existing title lock has time to rest", () => {
  assert.equal(blackOpenHolds(0), true);
  assert.equal(blackOpenHolds(BLACK_OPEN.titleAt - 1), true);
  assert.equal(blackOpenHolds(BLACK_OPEN.titleAt), false);
  assert.equal(lockX(0), -72);
  assert.equal(lockX(45), 0);
  assert.equal(lockX(100), 0);
  const home = BLACK_OPEN.titleAt + 45;
  assert.equal(home, 81);
  assert.ok(INTRO_OPEN_FRAMES - home >= 45);
  assert.ok(INTRO_OPEN_FRAMES > home);
});

test("bad open frames are rejected", () => {
  assert.throws(() => blackOpenHolds(-1));
  assert.throws(() => blackOpenHolds(1.5));
});

test("the two opens are different sentences and neither repeats the hold word", () => {
  assert.equal(introOpenDefaults.open, "cold");
  assert.equal(introOpenIdentDefaults.open, "ident");
  assert.notEqual(introOpenDefaults.title, introOpenIdentDefaults.title);
  assert.notEqual(introOpenDefaults.eyebrow, introOpenIdentDefaults.eyebrow);
  assert.equal(introOpenDefaults.title.split(introOpenDefaults.emphasis).length, 2);
  assert.equal(
    introOpenIdentDefaults.title.split(introOpenIdentDefaults.emphasis).length,
    2,
  );
  assert.equal(introOpenDefaults.gloss.includes(introOpenDefaults.emphasis), false);
  assert.equal(
    introOpenIdentDefaults.gloss.includes(introOpenIdentDefaults.emphasis),
    false,
  );
  assert.equal("index" in introOpenDefaults, false);
  assert.equal("index" in introOpenIdentDefaults, false);
});

test("a chapter index cannot turn the open into a bumper", () => {
  assert.equal(introOpenSchema.safeParse(introOpenDefaults).success, true);
  assert.equal(introOpenSchema.safeParse(introOpenIdentDefaults).success, true);
  assert.equal(
    introOpenSchema.safeParse({...introOpenDefaults, index: "01"}).success,
    false,
  );
  assert.equal(
    introOpenSchema.safeParse({...introOpenDefaults, open: "chapter"}).success,
    false,
  );
  assert.equal(chapterBumperSchema.safeParse(introOpenDefaults).success, false);
});

test("intro-open reuses the title lock and stays flat", () => {
  const source = readFileSync(
    path.join(root, "src/templates/intro-open/IntroOpen.tsx"),
    "utf8",
  );
  const lock = readFileSync(path.join(root, "src/motion/lockShift.ts"), "utf8");
  assert.equal(lock.includes("const TRAVEL = 72"), true);
  assert.equal(source.includes("TypeLockup"), true);
  assert.equal(source.includes("Sequence"), true);
  assert.equal(source.includes("layout=\"none\""), true);
  assert.equal(source.includes("BLACK_OPEN.titleAt"), true);
  assert.equal(source.includes("open === \"ident\""), true);
  assert.equal(source.includes("ChapterBumper"), false);
  assert.equal(source.includes("space-onelongtake"), false);
  assert.equal(source.includes("@react-three"), false);
  assert.equal(source.includes("opacity"), false);
  assert.equal(source.includes("translateY"), false);
  assert.equal(source.includes("tokens.color.hold"), false);
  assert.equal(source.includes("tokens.color.line"), true);
  assert.equal(source.includes("motion={false}"), false);
});
