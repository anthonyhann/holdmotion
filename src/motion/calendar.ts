import {Easing, interpolate} from "remotion";
import {enterAt, settledAt} from "./stagger.ts";

/**
 * One date landing on the existing stagger beat.
 * date-settle scales one sourced day into its cell, then holds.
 * The beat spacing is stagger-beat. The scale is not a second move,
 * and it is not a light-up. There is no formula and no ring.
 */
export const CALENDAR_MOTION = "date-settle" as const;

export const CALENDAR_COLUMNS = 7;
export const CALENDAR_CELL = 60;
export const CALENDAR_GAP = 8;
/** One to three sourced days. A fourth date is a list without a cut. */
export const CALENDAR_MAX_DAYS = 3;

export const CALENDAR_STACK = {
  marginTop: 40,
  monthBlock: 32,
  weekBlock: 28,
  sourceGap: 28,
} as const;

/** Monday-first column names. These are the grid, not a schedule. */
export const WEEKDAY_LABELS = ["一", "二", "三", "四", "五", "六", "日"] as const;

const clampEase = {
  extrapolateLeft: "clamp",
  extrapolateRight: "clamp",
  easing: Easing.out(Easing.cubic),
} as const;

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

const assertCount = (count: number) => {
  if (!Number.isInteger(count) || count < 1 || count > CALENDAR_MAX_DAYS) {
    throw new Error("CalendarGrid keeps one to three dates");
  }
};

/** Days in a Gregorian month. February follows the leap-year rule. */
export const daysInMonth = (year: number, month: number) => {
  if (!Number.isInteger(year) || year < 1 || year > 9999) {
    throw new Error("year must be an integer from 1 to 9999");
  }
  if (!Number.isInteger(month) || month < 1 || month > 12) {
    throw new Error("month must be an integer from 1 to 12");
  }
  return new Date(Date.UTC(year, month, 0)).getUTCDate();
};

/**
 * Column of this civil date when Monday is column 0.
 * Sunday is column 6. The grid does not start on Sunday.
 */
export const mondayColumn = (year: number, month: number, day: number) => {
  const length = daysInMonth(year, month);
  if (!Number.isInteger(day) || day < 1 || day > length) {
    throw new Error("day is outside this month");
  }
  const jsDay = new Date(Date.UTC(year, month - 1, day)).getUTCDay();
  return (jsDay + 6) % 7;
};

/** Empty cells before day 1. They are not the previous month. */
export const leadingBlanks = (year: number, month: number) =>
  mondayColumn(year, month, 1);

export const gridRows = (year: number, month: number) =>
  Math.ceil((leadingBlanks(year, month) + daysInMonth(year, month)) / CALENDAR_COLUMNS);

/** Slot in the Monday-first grid. Day 1 sits after the leading blanks. */
export const cellSlot = (year: number, month: number, day: number) =>
  leadingBlanks(year, month) + day - 1;

export const calendarGridWidth = () =>
  CALENDAR_COLUMNS * CALENDAR_CELL + (CALENDAR_COLUMNS - 1) * CALENDAR_GAP;

export const calendarGridHeight = (rows: number) => {
  if (!Number.isInteger(rows) || rows < 4 || rows > 6) {
    throw new Error("a month grid has 4, 5, or 6 rows");
  }
  return rows * CALENDAR_CELL + (rows - 1) * CALENDAR_GAP;
};

/** Height of the grid block under the title, before the source line's type. */
export const calendarStackHeight = (rows: number) =>
  CALENDAR_STACK.marginTop +
  CALENDAR_STACK.monthBlock +
  CALENDAR_STACK.weekBlock +
  calendarGridHeight(rows) +
  CALENDAR_STACK.sourceGap;

/** Enter frame for this date. The clock is stagger-beat, shifted by startFrame. */
export const dateEnterAt = (index: number, count: number, startFrame: number = 0) => {
  assertStart(startFrame);
  assertCount(count);
  if (!Number.isInteger(index) || index < 0 || index >= count) {
    throw new Error("date index is outside this grid");
  }
  return enterAt(index) + startFrame;
};

/** The frame when this day is exactly home, and every later frame stays there. */
export const dateSettledAt = (index: number, count: number, startFrame: number = 0) => {
  assertStart(startFrame);
  assertCount(count);
  if (!Number.isInteger(index) || index < 0 || index >= count) {
    throw new Error("date index is outside this grid");
  }
  return settledAt(index) + startFrame;
};

/** The frame when the last sourced day is home. */
export const dateGroupSettledAt = (count: number, startFrame: number = 0) =>
  dateSettledAt(count - 1, count, startFrame);

/**
 * Scale of one day numeral at this frame.
 * At and before the enter frame this is exactly 0.
 * At and after the settle frame this is exactly 1.
 */
export const dateScale = (
  frame: number,
  index: number,
  count: number,
  startFrame: number = 0,
) => {
  assertFrame(frame);
  const enter = dateEnterAt(index, count, startFrame);
  const settled = dateSettledAt(index, count, startFrame);
  if (frame <= enter) {
    return 0;
  }
  if (frame >= settled) {
    return 1;
  }
  return interpolate(frame, [enter, settled], [0, 1], clampEase);
};

/** The citation has to be on screen. A missing 出处 means the dates are not drawn. */
export const assertCalendarSource = (source: string) => {
  if (!source.includes("出处")) {
    throw new Error("source must put 出处 on screen");
  }
  if (/[0-9０-９%％]/.test(source)) {
    throw new Error("source must not carry another number");
  }
};

/** Copy around the grid may not smuggle a second, unsourced figure. */
export const assertCalendarCopy = (value: string, name: string) => {
  if (value.length === 0) {
    throw new Error(`${name} must not be empty`);
  }
  if (/[0-9０-９%％]/.test(value)) {
    throw new Error(`${name} must not carry an unsourced digit`);
  }
};

/**
 * One month and one to three days inside it.
 * Days are strictly increasing, so the beat order is the calendar order.
 */
export const assertCalendarDays = (
  year: number,
  month: number,
  days: readonly number[],
) => {
  assertCount(days.length);
  const length = daysInMonth(year, month);
  let previous = 0;
  for (const day of days) {
    if (!Number.isInteger(day) || day < 1 || day > length) {
      throw new Error("day is outside this month");
    }
    if (day <= previous) {
      throw new Error("days must be strictly increasing");
    }
    previous = day;
  }
};
