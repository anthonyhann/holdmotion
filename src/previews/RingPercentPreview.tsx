import {RingPercent} from "../components/RingPercent";
import {SafeFrame} from "../components/SafeFrame";
import {TypeLockup} from "../components/TypeLockup";
import type {RingPercentContent} from "../content/schemas";
import {tokens} from "../tokens";

/**
 * Proof composition for one sourced ring.
 * The title stays still. The arc is the only motion.
 * This is not a scene template, and it is not a count.
 */
export const RingPercentPreview = ({
  eyebrow,
  title,
  emphasis,
  gloss,
  label,
  source,
  to,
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
        <RingPercent to={to} source={source} label={label} />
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
