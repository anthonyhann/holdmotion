import {CalendarGrid} from "../components/CalendarGrid";
import {SafeFrame} from "../components/SafeFrame";
import {TypeLockup} from "../components/TypeLockup";
import type {CalendarGridContent} from "../content/schemas";
import {tokens} from "../tokens";

/**
 * Proof composition for one sourced month grid.
 * The title stays still. The day marks are the only motion.
 * This is not a scene template, and it is not a product calendar.
 */
export const CalendarGridPreview = ({
  eyebrow,
  title,
  emphasis,
  gloss,
  source,
  year,
  month,
  days,
}: CalendarGridContent) => {
  return (
    <SafeFrame>
      <div style={{height: "100%", display: "flex", flexDirection: "column"}}>
        <TypeLockup
          eyebrow={eyebrow}
          title={title}
          emphasis={emphasis}
          gloss={gloss}
          motion={false}
        />
        <CalendarGrid year={year} month={month} days={days} source={source} />
        <div
          style={{
            marginTop: "auto",
            height: tokens.hairline,
            backgroundColor: tokens.color.line,
          }}
        />
      </div>
    </SafeFrame>
  );
};
