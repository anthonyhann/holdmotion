import {RingPercent} from "../components/RingPercent";
import {SafeFrame} from "../components/SafeFrame";
import {TypeLockup} from "../components/TypeLockup";
import type {RingPercentContent} from "../content/schemas";
import {tokens} from "../tokens";

/**
 * Proof composition for one sourced ring.
 * The title stays still. The arc, and the integer that reads it, are the only motion.
 * This is not a scene template, and it is not CountUp or data-compare.
 */
export const RingPercentPreview = ({
  eyebrow,
  title,
  emphasis,
  gloss,
  source,
  percent,
}: RingPercentContent) => {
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
        <RingPercent percent={percent} source={source} />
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
