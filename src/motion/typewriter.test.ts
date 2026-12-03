import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
import path from "node:path";
import {test} from "node:test";
import {
  typewriterDefaults,
  typewriterScrambleDefaults,
} from "../content/defaults.ts";
import {TYPEWRITER_FRAMES} from "../content/timing.ts";
import {
  SCRAMBLE_GLYPHS,
  TYPE_ON,
  glyphsAt,
  lineSettledFrame,
  nextLineStart,
  scrambleGlyph,
  shownText,
  unitOpenFrame,
  unitStarts,
} from "./typewriter.ts";

const root = process.cwd();

const read = (file: string) => readFileSync(path.join(root, file), "utf8");

test("a line settles, holds, then the next line starts", () => {
  const title = typewriterDefaults.title;
  const gloss = typewriterDefaults.gloss;
  assert.equal(lineSettledFrame(title, "type", "char", 0), 18);
  assert.equal(nextLineStart(title, "type", "char", 0), 18 + TYPE_ON.lineHold);
  assert.ok(TYPE_ON.lineHold > TYPE_ON.framesPerUnit);
  const glossStart = nextLineStart(title, "type", "char", 0);
  const glossHome = lineSettledFrame(gloss, "type", "char", glossStart);
  assert.equal(glossStart, 48);
  assert.equal(glossHome, 84);
  assert.ok(TYPEWRITER_FRAMES - glossHome >= 45);

  const scrambleTitle = typewriterScrambleDefaults.title;
  const scrambleGloss = typewriterScrambleDefaults.gloss;
  assert.equal(lineSettledFrame(scrambleTitle, "scramble", "char", 0), 24);
  const scrambleGlossStart = nextLineStart(scrambleTitle, "scramble", "char", 0);
  assert.equal(scrambleGlossStart, 54);
  const scrambleHome = lineSettledFrame(
    scrambleGloss,
    "scramble",
    "char",
    scrambleGlossStart,
  );
  assert.equal(scrambleHome, 96);
  assert.ok(TYPEWRITER_FRAMES - scrambleHome >= 45);
});

test("type-on reveals one character at a time and then stays", () => {
  const title = typewriterDefaults.title;
  const emphasis = typewriterDefaults.emphasis;
  assert.equal(shownText(glyphsAt(0, title, emphasis, "type", "char", 0)), "逐");
  assert.equal(
    glyphsAt(0, title, emphasis, "type", "char", 0).some((item) => item.hold),
    false,
  );
  assert.equal(shownText(glyphsAt(17, title, emphasis, "type", "char", 0)), "逐字停");
  const home = glyphsAt(18, title, emphasis, "type", "char", 0);
  assert.equal(shownText(home), title);
  assert.deepEqual(
    home.map((item) => item.hold),
    [false, false, true, true],
  );
  assert.equal(
    shownText(glyphsAt(18 + 40, title, emphasis, "type", "char", 0)),
    title,
  );
  const glossStart = nextLineStart(title, "type", "char", 0);
  assert.equal(
    glyphsAt(glossStart - 1, typewriterDefaults.gloss, undefined, "type", "char", glossStart)
      .length,
    0,
  );
  assert.equal(
    shownText(
      glyphsAt(glossStart, typewriterDefaults.gloss, undefined, "type", "char", glossStart),
    ),
    "写",
  );
});

test("scramble-resolve locks to the real character and does not keep cycling", () => {
  const title = typewriterScrambleDefaults.title;
  const emphasis = typewriterScrambleDefaults.emphasis;
  const first = glyphsAt(0, title, emphasis, "scramble", "char", 0);
  assert.equal(first.length, 1);
  assert.equal(first[0]?.hold, false);
  assert.notEqual(first[0]?.glyph, "乱");
  assert.ok(SCRAMBLE_GLYPHS.includes(first[0]?.glyph as (typeof SCRAMBLE_GLYPHS)[number]));
  assert.notEqual(
    scrambleGlyph(0, 0, 0),
    scrambleGlyph(0, 2, 0),
  );
  const locking = glyphsAt(6, title, emphasis, "scramble", "char", 0);
  assert.equal(locking[0]?.glyph, "乱");
  assert.equal(locking[0]?.hold, false);
  assert.notEqual(locking[1]?.glyph, "码");
  assert.equal(locking[1]?.hold, false);
  const early = glyphsAt(23, title, emphasis, "scramble", "char", 0);
  assert.equal(early[3]?.hold, false);
  assert.notEqual(early[3]?.glyph, "定");
  const home = glyphsAt(24, title, emphasis, "scramble", "char", 0);
  assert.equal(shownText(home), title);
  assert.deepEqual(
    home.map((item) => item.hold),
    [false, false, true, true],
  );
  assert.equal(
    shownText(glyphsAt(24 + 40, title, emphasis, "scramble", "char", 0)),
    title,
  );
  for (const glyph of SCRAMBLE_GLYPHS) {
    assert.equal(title.includes(glyph), false);
    assert.equal(typewriterDefaults.title.includes(glyph), false);
  }
});

test("word units step on whitespace and a line without spaces is one word", () => {
  assert.deepEqual(
    unitStarts("先写 再停", "word").map((item) => item.text),
    ["先写", "再停"],
  );
  assert.equal(unitOpenFrame(0, 1), TYPE_ON.framesPerUnit);
  assert.equal(shownText(glyphsAt(0, "先写 再停", "先写", "type", "word", 0)), "先写");
  const both = glyphsAt(TYPE_ON.framesPerUnit, "先写 再停", "再停", "type", "word", 0);
  assert.equal(shownText(both), "先写再停");
  assert.deepEqual(
    both.map((item) => item.hold),
    [false, false, true, true],
  );
  assert.equal(unitStarts("逐字停住", "word").length, 1);
  assert.equal(lineSettledFrame("逐字停住", "type", "word", 0), 0);
});

test("bad typewriter inputs are rejected", () => {
  assert.throws(() => unitOpenFrame(-1, 0));
  assert.throws(() => unitOpenFrame(0, -1));
  assert.throws(() => glyphsAt(-1, "逐字", undefined, "type", "char", 0));
  assert.throws(() => scrambleGlyph(0, 0, 1));
});

test("the two demos share one id and differ by reveal", () => {
  assert.equal(typewriterDefaults.reveal, "type");
  assert.equal(typewriterScrambleDefaults.reveal, "scramble");
  assert.notEqual(typewriterDefaults.title, typewriterScrambleDefaults.title);
  assert.equal(typewriterDefaults.title.split(typewriterDefaults.emphasis).length, 2);
  assert.equal(
    typewriterScrambleDefaults.title.split(typewriterScrambleDefaults.emphasis).length,
    2,
  );
  const schemas = read("src/content/schemas.ts");
  const cardStart = schemas.indexOf("export const cardTemplateIdSchema");
  const cardEnd = schemas.indexOf("export type CardTemplateId");
  const card = schemas.slice(cardStart, cardEnd);
  assert.equal(card.includes("title-lock"), true);
  assert.equal(card.includes("TypewriterLine"), false);
});

test("the default lock path is untouched and the new motion is not noise", () => {
  const lockup = read("src/components/TypeLockup.tsx");
  assert.equal(lockup.includes("useLockShift"), true);
  assert.equal(lockup.includes("reveal ? 0"), true);
  const titleLock = read("src/templates/title-lock/TitleLock.tsx");
  assert.equal(titleLock.includes("reveal"), false);
  const intro = read("src/templates/intro-open/IntroOpen.tsx");
  assert.equal(intro.includes("reveal="), false);
  const motion = read("src/motion/typewriter.ts");
  assert.equal(motion.includes("Math.random"), false);
  assert.equal(motion.includes("opacity"), false);
  const line = read("src/components/TypewriterLine.tsx");
  assert.equal(line.includes("useCurrentFrame"), true);
  assert.equal(line.includes("opacity"), false);
  assert.equal(line.includes("translate"), false);
  assert.equal(line.includes("tokens.color.hold"), true);
  const preview = read("src/previews/TypewriterLinePreview.tsx");
  assert.equal(preview.includes("TypeLockup"), true);
  assert.equal(preview.includes("space-onelongtake"), false);
  assert.equal(preview.includes("@react-three"), false);
  assert.equal(preview.includes("motion={false}"), true);
});
