/**
 * type-on and scramble-resolve.
 * One clock, two reveals. A unit appears in its final place. It does not
 * slide and it does not fade. After a line settles, the next line waits
 * lineHold frames. Scramble glyphs are a fixed cycle, not random noise.
 * The vocabulary list has no typewriter word. These two names are local.
 */
export const TYPE_ON = {
  framesPerUnit: 6,
  scrambleFrames: 6,
  lineHold: 30,
} as const;

/** Stroke placeholders. None of these are the demo's real characters. */
export const SCRAMBLE_GLYPHS = ["一", "丨", "十", "口", "日", "田"] as const;

export type TypewriterReveal = "type" | "scramble";
export type TypewriterUnit = "char" | "word";

export type TypewriterUnitStart = {
  text: string;
  charIndex: number;
};

export type TypewriterGlyph = {
  glyph: string;
  hold: boolean;
};

const assertStart = (startFrame: number) => {
  if (!Number.isInteger(startFrame) || startFrame < 0) {
    throw new Error("startFrame must be an integer >= 0");
  }
};

const assertFrame = (frame: number) => {
  if (!Number.isInteger(frame) || frame < 0) {
    throw new Error("frame must be an integer >= 0");
  }
};

const charsOf = (text: string) => Array.from(text);

export const unitStarts = (
  text: string,
  unit: TypewriterUnit,
): TypewriterUnitStart[] => {
  const chars = charsOf(text);
  if (unit === "char") {
    return chars.map((glyph, charIndex) => ({text: glyph, charIndex}));
  }
  const units: TypewriterUnitStart[] = [];
  let buffer = "";
  let bufferStart = 0;
  const flush = () => {
    if (buffer.length === 0) {
      return;
    }
    units.push({text: buffer, charIndex: bufferStart});
    buffer = "";
  };
  for (const [charIndex, glyph] of chars.entries()) {
    if (/\s/u.test(glyph)) {
      flush();
      continue;
    }
    if (buffer.length === 0) {
      bufferStart = charIndex;
    }
    buffer += glyph;
  }
  flush();
  return units;
};

export const emphasisSpan = (text: string, emphasis: string | undefined) => {
  if (!emphasis || emphasis.length === 0) {
    return null;
  }
  const at = text.indexOf(emphasis);
  if (at < 0 || text.split(emphasis).length !== 2) {
    return null;
  }
  const start = charsOf(text.slice(0, at)).length;
  const length = charsOf(emphasis).length;
  return {start, end: start + length};
};

export const unitOpenFrame = (startFrame: number, unitIndex: number) => {
  assertStart(startFrame);
  if (!Number.isInteger(unitIndex) || unitIndex < 0) {
    throw new Error("unit index must be an integer >= 0");
  }
  return startFrame + unitIndex * TYPE_ON.framesPerUnit;
};

export const unitSetFrame = (
  startFrame: number,
  unitIndex: number,
  reveal: TypewriterReveal,
) =>
  unitOpenFrame(startFrame, unitIndex) +
  (reveal === "scramble" ? TYPE_ON.scrambleFrames : 0);

export const lineSettledFrame = (
  text: string,
  reveal: TypewriterReveal,
  unit: TypewriterUnit,
  startFrame: number,
) => {
  const units = unitStarts(text, unit);
  if (units.length === 0) {
    assertStart(startFrame);
    return startFrame;
  }
  return unitSetFrame(startFrame, units.length - 1, reveal);
};

/** The next line starts only after this line has settled and held. */
export const nextLineStart = (
  text: string,
  reveal: TypewriterReveal,
  unit: TypewriterUnit,
  startFrame: number,
) => lineSettledFrame(text, reveal, unit, startFrame) + TYPE_ON.lineHold;

export const scrambleGlyph = (
  charIndex: number,
  frame: number,
  openFrame: number,
) => {
  assertFrame(frame);
  if (!Number.isInteger(charIndex) || charIndex < 0) {
    throw new Error("char index must be an integer >= 0");
  }
  if (!Number.isInteger(openFrame) || frame < openFrame) {
    throw new Error("scramble glyph is not open yet");
  }
  const tick = Math.floor((frame - openFrame) / 2);
  return SCRAMBLE_GLYPHS[(charIndex * 3 + tick) % SCRAMBLE_GLYPHS.length];
};

export const glyphsAt = (
  frame: number,
  text: string,
  emphasis: string | undefined,
  reveal: TypewriterReveal,
  unit: TypewriterUnit,
  startFrame: number,
): TypewriterGlyph[] => {
  assertFrame(frame);
  const units = unitStarts(text, unit);
  const span = emphasisSpan(text, emphasis);
  const shown: TypewriterGlyph[] = [];
  for (const [unitIndex, item] of units.entries()) {
    const open = unitOpenFrame(startFrame, unitIndex);
    if (frame < open) {
      continue;
    }
    const set = unitSetFrame(startFrame, unitIndex, reveal);
    const phase = frame >= set ? "set" : "scramble";
    const chars = charsOf(item.text);
    for (const [offset, glyph] of chars.entries()) {
      const charIndex = item.charIndex + offset;
      const hold =
        phase === "set" &&
        span !== null &&
        charIndex >= span.start &&
        charIndex < span.end;
      shown.push({
        glyph:
          phase === "set" ? glyph : scrambleGlyph(charIndex, frame, open),
        hold,
      });
    }
  }
  return shown;
};

export const shownText = (glyphs: readonly TypewriterGlyph[]) =>
  glyphs.map((item) => item.glyph).join("");
