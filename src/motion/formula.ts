import {Easing, interpolate} from "remotion";
import {enterAt, settledAt} from "./stagger.ts";

/**
 * One sourced addition.
 * sum-settle reveals each term on the stagger beat and keeps the total
 * equal to the terms already on screen, then holds.
 * The beat spacing is stagger-beat. The total is that same reveal,
 * not a second count. There is no ring and no calendar.
 */
export const FORMULA_MOTION = "sum-settle" as const;

/** Two or three addends. One term is not a formula. A fourth is a list. */
export const FORMULA_MIN_TERMS = 2;
export const FORMULA_MAX_TERMS = 3;

export const FORMULA_LAYOUT = {
  marginTop: 48,
  row: 64,
  operator: 56,
  ruleGap: 20,
  sourceGap: 28,
} as const;

const clampEase = {
  extrapolateLeft: "clamp",
  extrapolateRight: "clamp",
  easing: Easing.out(Easing.cubic),
} as const;

export type FormulaTerm = {
  label: string;
  value: number;
};

const assertFrame = (frame: number) => {
  if (!Number.isInteger(frame) || frame < 0) {
    throw new Error("frame must be an integer >= 0");
  }
};

const assertStart = (startFrame: number) => {
  if (!Number.isInteger(startFrame) || startFrame < 0) {
    throw new Error("startFrame must be an integer >= 0");
  }
};

const noDigit = (value: string) => !/[0-9０-９%％]/.test(value);

const assertCount = (count: number) => {
  if (
    !Number.isInteger(count) ||
    count < FORMULA_MIN_TERMS ||
    count > FORMULA_MAX_TERMS
  ) {
    throw new Error("FormulaStack keeps two or three terms");
  }
};

const assertIndex = (index: number, count: number) => {
  assertCount(count);
  if (!Number.isInteger(index) || index < 0 || index >= count) {
    throw new Error("term index is outside this formula");
  }
};

/** The citation has to be on screen. A missing 出处 means the formula is not drawn. */
export const assertFormulaSource = (source: string) => {
  if (!source.includes("出处")) {
    throw new Error("source must put 出处 on screen");
  }
  if (!noDigit(source)) {
    throw new Error("source must not carry another number");
  }
};

/** Copy around the formula may not smuggle a second, unsourced figure. */
export const assertFormulaCopy = (value: string, name: string) => {
  if (value.length === 0) {
    throw new Error(`${name} must not be empty`);
  }
  if (!noDigit(value)) {
    throw new Error(`${name} must not carry an unsourced digit`);
  }
};

/**
 * Two or three positive addends, in the order they reveal.
 * Labels stay free of digits, and no two rows share a label.
 */
export const assertFormulaTerms = (terms: readonly FormulaTerm[]) => {
  assertCount(terms.length);
  const seen = new Set<string>();
  for (const term of terms) {
    assertFormulaCopy(term.label, "label");
    if (term.label.length > 4) {
      throw new Error("label must be at most 4 characters");
    }
    if (seen.has(term.label)) {
      throw new Error("labels must be unique");
    }
    seen.add(term.label);
    if (!Number.isInteger(term.value) || term.value < 1 || term.value > 9999) {
      throw new Error("term value must be an integer from 1 to 9999");
    }
  }
};

/** The result label is a row name, not another addend. */
export const assertFormulaResult = (result: string, terms: readonly FormulaTerm[]) => {
  assertFormulaCopy(result, "result");
  if (result.length > 4) {
    throw new Error("result must be at most 4 characters");
  }
  if (terms.some((term) => term.label === result)) {
    throw new Error("result label must differ from the terms");
  }
};

/** Enter frame for this term. The clock is stagger-beat, shifted by startFrame. */
export const termEnterAt = (index: number, count: number, startFrame: number = 0) => {
  assertStart(startFrame);
  assertIndex(index, count);
  return enterAt(index) + startFrame;
};

/** The frame when this term shows its full value, and every later frame stays there. */
export const termSettledAt = (index: number, count: number, startFrame: number = 0) => {
  assertStart(startFrame);
  assertIndex(index, count);
  return settledAt(index) + startFrame;
};

/** The frame when the last term shows its full value. */
export const termGroupSettledAt = (count: number, startFrame: number = 0) =>
  termSettledAt(count - 1, count, startFrame);

/** Sum of the sourced addends. This is the held total, not a separate figure. */
export const formulaSum = (terms: readonly FormulaTerm[]) => {
  assertFormulaTerms(terms);
  return terms.reduce((sum, term) => sum + term.value, 0);
};

/**
 * Integer shown for one term at this frame.
 * At and before the enter frame this is absent.
 * A rounded reading of 0 stays absent, so 0 is not claimed as a figure.
 * At and after the settle frame this is exactly the term value.
 */
export const termAt = (
  frame: number,
  index: number,
  terms: readonly FormulaTerm[],
  startFrame: number = 0,
): number | null => {
  assertFrame(frame);
  assertFormulaTerms(terms);
  const enter = termEnterAt(index, terms.length, startFrame);
  const settled = termSettledAt(index, terms.length, startFrame);
  const value = terms[index]?.value;
  if (value === undefined) {
    throw new Error("term index is outside this formula");
  }
  if (frame <= enter) {
    return null;
  }
  if (frame >= settled) {
    return value;
  }
  const amount = interpolate(frame, [enter, settled], [0, value], clampEase);
  const rounded = Math.min(value, Math.max(0, Math.round(amount)));
  if (rounded <= 0) {
    return null;
  }
  return rounded;
};

/**
 * Total on screen: the sum of the term integers already drawn.
 * Absent while every term is still absent.
 * At and after the last settle frame this is formulaSum.
 */
export const sumAt = (
  frame: number,
  terms: readonly FormulaTerm[],
  startFrame: number = 0,
): number | null => {
  assertFrame(frame);
  assertFormulaTerms(terms);
  let total = 0;
  let any = false;
  for (let index = 0; index < terms.length; index += 1) {
    const shown = termAt(frame, index, terms, startFrame);
    if (shown !== null) {
      total += shown;
      any = true;
    }
  }
  return any ? total : null;
};

/** Reserved digit columns for one term, so the reading does not jump sideways. */
export const termSlots = (value: number) => {
  if (!Number.isInteger(value) || value < 1 || value > 9999) {
    throw new Error("term value must be an integer from 1 to 9999");
  }
  return String(value).length;
};

/** Reserved digit columns for the held total. */
export const sumSlots = (terms: readonly FormulaTerm[]) => String(formulaSum(terms)).length;

/** Height of the stack under the title, before the source line's type. */
export const formulaStackHeight = (count: number) => {
  assertCount(count);
  return (
    FORMULA_LAYOUT.marginTop +
    count * FORMULA_LAYOUT.row +
    FORMULA_LAYOUT.ruleGap +
    1 +
    FORMULA_LAYOUT.ruleGap +
    FORMULA_LAYOUT.row +
    FORMULA_LAYOUT.sourceGap
  );
};
