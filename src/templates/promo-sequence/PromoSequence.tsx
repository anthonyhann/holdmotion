import {SafeFrame} from "../../components/SafeFrame";
import {StaggerList} from "../../components/StaggerList";
import {TypeLockup} from "../../components/TypeLockup";
import type {PromoSequenceProps} from "../../content/schemas";
import {PROMO_MARK} from "../../motion/stagger";
import {tokens} from "../../tokens";

/** Title stays put. The one motion is the beat list locking into its tracks. */
export const PromoSequence = ({
  eyebrow,
  index,
  title,
  emphasis,
  gloss,
  rhythm,
  points,
}: PromoSequenceProps) => {
  return (
    <SafeFrame>
      <div style={{height: "100%", display: "flex", flexDirection: "column"}}>
        <TypeLockup
          eyebrow={eyebrow}
          index={index}
          title={title}
          emphasis={emphasis}
          gloss={gloss}
          motion={false}
        />
        <div style={{marginTop: 72, maxWidth: tokens.measure}}>
          <StaggerList items={points} markWidth={PROMO_MARK[rhythm]} />
        </div>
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
