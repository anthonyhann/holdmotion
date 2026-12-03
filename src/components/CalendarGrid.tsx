import {useCurrentFrame} from "remotion";
import {
  CALENDAR_CELL,
  CALENDAR_COLUMNS,
  CALENDAR_GAP,
  CALENDAR_STACK,
  WEEKDAY_LABELS,
  assertCalendarDays,
  assertCalendarSource,
  calendarGridWidth,
  dateScale,
  daysInMonth,
  gridRows,
  leadingBlanks,
} from "../motion/calendar";
import {text} from "../text";
import {tokens} from "../tokens";

export type CalendarGridProps = {
  year: number;
  month: number;
  days: readonly number[];
  source: string;
  startFrame?: number;
};

/**
 * One month grid. Sourced days scale into their cells, then hold.
 * date-settle only. The beat is stagger-beat.
 * Unmarked cells stay empty, so those dates are not claimed.
 * No formula, no ring, no event chips, no product chrome.
 */
export const CalendarGrid = ({
  year,
  month,
  days,
  source,
  startFrame = 0,
}: CalendarGridProps) => {
  const frame = useCurrentFrame();
  assertCalendarSource(source);
  assertCalendarDays(year, month, days);
  const rows = gridRows(year, month);
  const leading = leadingBlanks(year, month);
  const length = daysInMonth(year, month);
  const slots = rows * CALENDAR_COLUMNS;
  const width = calendarGridWidth();
  return (
    <div style={{marginTop: CALENDAR_STACK.marginTop, width: tokens.measure}}>
      <div
        style={{
          height: CALENDAR_STACK.monthBlock,
          display: "flex",
          alignItems: "center",
        }}
      >
        <p
          style={text(
            tokens.type.eyebrow,
            tokens.type.eyebrowWeight,
            tokens.color.mist,
            1.2,
          )}
        >
          {year}年{month}月
        </p>
      </div>
      <div
        style={{
          height: CALENDAR_STACK.weekBlock,
          width,
          display: "grid",
          gridTemplateColumns: `repeat(${CALENDAR_COLUMNS}, ${CALENDAR_CELL}px)`,
          columnGap: CALENDAR_GAP,
        }}
      >
        {WEEKDAY_LABELS.map((label) => (
          <div
            key={label}
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <span
              style={text(
                tokens.type.eyebrow,
                tokens.type.eyebrowWeight,
                tokens.color.mist,
                1,
              )}
            >
              {label}
            </span>
          </div>
        ))}
      </div>
      <div
        style={{
          width,
          display: "grid",
          gridTemplateColumns: `repeat(${CALENDAR_COLUMNS}, ${CALENDAR_CELL}px)`,
          gap: CALENDAR_GAP,
        }}
      >
        {Array.from({length: slots}, (_, slot) => {
          const day = slot - leading + 1;
          const inMonth = day >= 1 && day <= length;
          const markIndex = inMonth ? days.indexOf(day) : -1;
          const scale =
            markIndex >= 0 ? dateScale(frame, markIndex, days.length, startFrame) : 0;
          const shown = scale > 0;
          return (
            <div
              key={slot}
              style={{
                width: CALENDAR_CELL,
                height: CALENDAR_CELL,
                boxSizing: "border-box",
                border: `${tokens.hairline}px solid ${tokens.color.line}`,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <span
                style={{
                  ...text(
                    tokens.type.list,
                    tokens.type.listWeight,
                    tokens.color.glint,
                    1,
                  ),
                  transform: shown ? `scale(${scale})` : undefined,
                  transformOrigin: "center",
                }}
              >
                {shown ? day : ""}
              </span>
            </div>
          );
        })}
      </div>
      <p
        style={{
          ...text(
            tokens.type.gloss,
            tokens.type.glossWeight,
            tokens.color.mist,
            1.4,
          ),
          marginTop: CALENDAR_STACK.sourceGap,
        }}
      >
        {source}
      </p>
    </div>
  );
};
