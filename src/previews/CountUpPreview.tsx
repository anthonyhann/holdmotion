import {CountUp} from "../components/CountUp";
import {SafeFrame} from "../components/SafeFrame";
import {TypeLockup} from "../components/TypeLockup";
import type {CountUpContent} from "../content/schemas";
import {tokens} from "../tokens";

/**
 * Proof composition for one sourced count.
 * The title stays still. The integer is the only motion.
 * This is not a scene template, and it is not a chart.
 */
export const CountUpPreview = ({
  eyebrow,
  title,
  emphasis,
  gloss,
  label,
  source,
  from,
  to,
}: CountUpContent) => {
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
        <CountUp from={from} to={to} source={source} label={label} />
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
