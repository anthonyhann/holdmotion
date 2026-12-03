import {SafeFrame} from "../components/SafeFrame";
import {TypeLockup} from "../components/TypeLockup";
import type {TypewriterLineContent} from "../content/schemas";

/**
 * Proof composition for the TypewriterLine component.
 * It reuses TypeLockup. It is not a scene template and not a one-take.
 */
export const TypewriterLinePreview = ({
  eyebrow,
  title,
  emphasis,
  gloss,
  reveal,
  unit,
}: TypewriterLineContent) => {
  return (
    <SafeFrame>
      <TypeLockup
        eyebrow={eyebrow}
        title={title}
        emphasis={emphasis}
        gloss={gloss}
        reveal={reveal}
        unit={unit ?? "char"}
        motion={false}
      />
    </SafeFrame>
  );
};
