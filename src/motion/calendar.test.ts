import assert from "node:assert/strict";
import {readdirSync, readFileSync} from "node:fs";
import path from "node:path";
import {test} from "node:test";
import {calendarGridDefaults} from "../content/defaults.ts";
import {cardTemplateIdSchema, calendarGridSchema} from "../content/schemas.ts";
import {CALENDAR_GRID_FRAMES, HEIGHT} from "../content/timing.ts";
import {tokens} from "../tokens.ts";
import {enterAt, settledAt} from "./stagger.ts";
import {
  CALENDAR_CELL,
  CALENDAR_COLUMNS,
  CALENDAR_MAX_DAYS,
  CALENDAR_MOTION,
  WEEKDAY_LABELS,
  assertCalendarCopy,
  assertCalendarDays,
  assertCalendarSource,
  calendarGridWidth,
  calendarStackHeight,
  cellSlot,
  dateEnterAt,
  dateGroupSettledAt,
  dateScale,
  dateSettledAt,
  daysInMonth,
  gridRows,
  leadingBlanks,
  mondayColumn,
} from "./calendar.ts";

const root = process.cwd();
const count = calendarGridDefaults.days.length;
const settled = dateGroupSettledAt(count);

const gateHeaderDates = () => {
  const dir = path.join(root, "docs/gates");
  const found = new Set<string>();
  for (const name of readdirSync(dir)) {
    if (!name.endsWith(".md")) {
      continue;
    }
    const source = readFileSync(path.join(dir, name), "utf8");
    for (const match of source.matchAll(/^- 日期：(\d{4}-\d{2}-\d{2})/gm)) {
      const date = match[1];
      if (date) {
        found.add(date);
      }
    }
  }
  return [...found].sort();
};

test("date-settle lands on the stagger beat and then holds", () => {
  assert.equal(CALENDAR_MOTION, "date-settle");
  assert.equal(count, 2);
  assert.equal(dateEnterAt(0, count), enterAt(0));
  assert.equal(dateEnterAt(1, count), enterAt(1));
  assert.equal(dateSettledAt(0, count), settledAt(0));
  assert.equal(dateSettledAt(1, count), settledAt(1));
  assert.equal(dateEnterAt(0, count), 18);
  assert.equal(dateSettledAt(0, count), 30);
  assert.equal(dateEnterAt(1, count), 48);
  assert.equal(dateSettledAt(1, count), 60);
  assert.equal(settled, 60);
  assert.equal(CALENDAR_GRID_FRAMES - settled > 45, true);
  assert.equal(dateEnterAt(1, count) > dateSettledAt(0, count), true);
  assert.equal(dateScale(0, 0, count), 0);
  assert.equal(dateScale(18, 0, count), 0);
  assert.equal(dateScale(24, 0, count), 0.875);
  assert.equal(dateScale(24, 1, count), 0);
  assert.equal(dateScale(30, 0, count), 1);
  assert.equal(dateScale(30, 1, count), 0);
  assert.equal(dateScale(48, 1, count), 0);
  assert.equal(dateScale(60, 0, count), 1);
  assert.equal(dateScale(60, 1, count), 1);
  assert.equal(dateScale(150, 0, count), 1);
  assert.equal(dateScale(150, 1, count), 1);
  assert.equal(dateScale(CALENDAR_GRID_FRAMES - 1, 1, count), 1);
});

test("each day only grows, and a later start still holds empty first", () => {
  let previous = dateScale(0, 0, count);
  for (let frame = 1; frame <= dateSettledAt(0, count); frame += 1) {
    const scale = dateScale(frame, 0, count);
    assert.ok(scale >= previous, `frame ${frame}`);
    assert.ok(scale >= 0 && scale <= 1);
    previous = scale;
  }
  const start = 12;
  assert.equal(dateScale(0, 0, count, start), 0);
  assert.equal(dateScale(start, 0, count, start), 0);
  assert.equal(dateScale(dateSettledAt(0, count, start), 0, count, start), 1);
  assert.equal(dateScale(start + 24, 0, count, start), 0.875);
});

test("three dates still finish inside the hold, and a fourth is rejected", () => {
  assert.equal(dateGroupSettledAt(1), 30);
  assert.equal(dateGroupSettledAt(CALENDAR_MAX_DAYS), 90);
  assert.equal(CALENDAR_GRID_FRAMES - dateGroupSettledAt(CALENDAR_MAX_DAYS) > 45, true);
  assert.equal(dateScale(24, 2, 3), 0);
  assert.equal(dateScale(90, 2, 3), 1);
  assert.throws(() => dateScale(0, 0, 0), /one to three/);
  assert.throws(() => dateScale(0, 0, 4), /one to three/);
  assert.throws(() => dateScale(0, 2, 2), /outside this grid/);
  assert.throws(() => dateScale(-1, 0, count), /frame/);
  assert.throws(() => dateScale(0, 0, count, -1), /startFrame/);
});

test("December 2026 is a Monday-first grid, and only the sourced days have slots", () => {
  assert.equal(WEEKDAY_LABELS.length, CALENDAR_COLUMNS);
  assert.deepEqual([...WEEKDAY_LABELS], ["一", "二", "三", "四", "五", "六", "日"]);
  assert.equal(daysInMonth(2026, 12), 31);
  assert.equal(daysInMonth(2024, 2), 29);
  assert.equal(daysInMonth(2026, 2), 28);
  assert.equal(daysInMonth(1900, 2), 28);
  assert.equal(daysInMonth(2000, 2), 29);
  assert.equal(mondayColumn(2026, 12, 1), 1);
  assert.equal(mondayColumn(2026, 12, 2), 2);
  assert.equal(mondayColumn(2026, 12, 3), 3);
  assert.equal(mondayColumn(2026, 12, 7), 0);
  assert.equal(leadingBlanks(2026, 12), 1);
  assert.equal(gridRows(2026, 12), 5);
  assert.equal(cellSlot(2026, 12, 2), 2);
  assert.equal(cellSlot(2026, 12, 3), 3);
  assert.equal(gridRows(2024, 12), 6);
  assert.equal(leadingBlanks(2024, 12), 6);
  assert.throws(() => daysInMonth(2026, 13), /month/);
  assert.throws(() => mondayColumn(2026, 12, 32), /outside this month/);
});

test("the shipped grid fits the safe column, including a six-row month", () => {
  const safeHeight = HEIGHT - tokens.safe.top - tokens.safe.bottom;
  const titleBlock = 18 + 22 + 120 * 1.02 + 28 + 26 * 1.4;
  const sourceLine = tokens.type.gloss * 1.4;
  const occupied = (rows: number) =>
    titleBlock + calendarStackHeight(rows) + sourceLine + tokens.hairline;
  assert.equal(calendarGridWidth() <= tokens.measure, true);
  assert.equal(calendarGridWidth(), CALENDAR_COLUMNS * CALENDAR_CELL + 6 * 8);
  assert.equal(occupied(5) < safeHeight, true);
  assert.equal(occupied(6) < safeHeight, true);
  assert.equal(gridRows(2024, 12), 6);
});

test("the shipped days are the dates written on the gate records", () => {
  const dates = gateHeaderDates();
  assert.deepEqual(dates, ["2026-12-02", "2026-12-03"]);
  assert.equal(calendarGridDefaults.year, 2026);
  assert.equal(calendarGridDefaults.month, 12);
  assert.deepEqual(
    calendarGridDefaults.days,
    dates.map((date) => Number(date.slice(8))),
  );
  assert.equal(calendarGridDefaults.source.includes("出处"), true);
  assert.equal(calendarGridDefaults.source.includes("docs/gates"), true);
  assert.equal(calendarGridSchema.safeParse(calendarGridDefaults).success, true);
});

test("bad calendar inputs are rejected", () => {
  assert.throws(() => assertCalendarSource("未写来源"), /出处/);
  assert.throws(() => assertCalendarSource("出处：12"), /another number/);
  assert.throws(() => assertCalendarCopy("日子 2", "gloss"), /digit/);
  assert.throws(() => assertCalendarDays(2026, 12, []), /one to three/);
  assert.throws(() => assertCalendarDays(2026, 12, [2, 3, 4, 5]), /one to three/);
  assert.throws(() => assertCalendarDays(2026, 12, [3, 2]), /increasing/);
  assert.throws(() => assertCalendarDays(2026, 12, [2, 2]), /increasing/);
  assert.throws(() => assertCalendarDays(2026, 2, [31]), /outside this month/);
  assert.throws(() => assertCalendarDays(2026, 0, [1]), /month/);
});

test("the shipped calendar is sourced dates, and extras fail", () => {
  assert.equal(
    calendarGridSchema.safeParse({...calendarGridDefaults, source: "未写来源"}).success,
    false,
  );
  assert.equal(
    calendarGridSchema.safeParse({...calendarGridDefaults, gloss: "日子 2"}).success,
    false,
  );
  assert.equal(
    calendarGridSchema.safeParse({...calendarGridDefaults, source: "出处：2"}).success,
    false,
  );
  assert.equal(
    calendarGridSchema.safeParse({...calendarGridDefaults, index: "01"}).success,
    false,
  );
  assert.equal(
    calendarGridSchema.safeParse({...calendarGridDefaults, formula: true}).success,
    false,
  );
  assert.equal(
    calendarGridSchema.safeParse({...calendarGridDefaults, ring: true}).success,
    false,
  );
  assert.equal(
    calendarGridSchema.safeParse({...calendarGridDefaults, events: ["开会"]}).success,
    false,
  );
  assert.equal(
    calendarGridSchema.safeParse({...calendarGridDefaults, days: [2, 3, 4, 5]}).success,
    false,
  );
  assert.equal(
    calendarGridSchema.safeParse({...calendarGridDefaults, days: [3, 2]}).success,
    false,
  );
  assert.equal(cardTemplateIdSchema.safeParse("CalendarGrid").success, false);
});

test("CalendarGrid is not a hard-cut card and is not wired into earlier pictures", () => {
  const untouched = [
    "src/components/RingPercent.tsx",
    "src/components/CountUp.tsx",
    "src/components/IconStagger.tsx",
    "src/components/MotionPresets.tsx",
    "src/components/TypeLockup.tsx",
    "src/components/TypewriterLine.tsx",
    "src/components/MaskReveal.tsx",
    "src/components/StaggerList.tsx",
    "src/components/AmbientLoop.tsx",
    "src/components/DeviceFrame.tsx",
    "src/components/PlanarCamera.tsx",
    "src/motion/ring.ts",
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
    assert.equal(source.includes("CalendarGrid"), false, file);
    assert.equal(source.includes("date-settle"), false, file);
    assert.equal(source.includes("dateScale"), false, file);
  }
  const component = readFileSync(path.join(root, "src/components/CalendarGrid.tsx"), "utf8");
  assert.equal(component.includes("useCurrentFrame"), true);
  assert.equal(component.includes("useFrame("), false);
  assert.equal(component.includes("@react-three"), false);
  assert.equal(component.includes("from \"three\""), false);
  assert.equal(component.includes("Math.random"), false);
  assert.equal(component.includes("tokens.color.hold"), false);
  assert.equal(component.includes("opacity"), false);
  assert.equal(component.includes("translateY"), false);
  assert.equal(component.includes("translateX"), false);
  assert.equal(component.includes("borderRadius"), false);
  assert.equal(component.includes("linear-gradient"), false);
  assert.equal(component.includes("CountUp"), false);
  assert.equal(component.includes("RingPercent"), false);
  assert.equal(component.includes("IconStagger"), false);
  assert.equal(component.includes("MotionPresets"), false);
  assert.equal(component.includes("dateScale"), true);
  const preview = readFileSync(
    path.join(root, "src/previews/CalendarGridPreview.tsx"),
    "utf8",
  );
  assert.equal(preview.includes("TypeLockup"), true);
  assert.equal(preview.includes("motion={false}"), true);
  assert.equal(preview.includes("useFrame("), false);
  assert.equal(preview.includes("opacity"), false);
  assert.equal(preview.includes("translateY"), false);
  const motion = readFileSync(path.join(root, "src/motion/calendar.ts"), "utf8");
  assert.equal(motion.includes("enterAt"), true);
  assert.equal(motion.includes("settledAt"), true);
  assert.equal(motion.includes("from \"./stagger.ts\""), true);
  assert.equal(motion.includes("countAt"), false);
  assert.equal(motion.includes("ringAt"), false);
  assert.equal(motion.includes("iconScale"), false);
  assert.equal(motion.includes("Math.random"), false);
  assert.equal(motion.includes("useFrame("), false);
  assert.equal(motion.includes("@react-three"), false);
});
