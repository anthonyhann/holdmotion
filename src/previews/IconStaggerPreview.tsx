import {IconStagger} from "../components/IconStagger";
import {SafeFrame} from "../components/SafeFrame";
import {TypeLockup} from "../components/TypeLockup";
import type {IconStaggerContent} from "../content/schemas";
import {tokens} from "../tokens";

/**
 * Proof composition for one icon stagger.
 * The title stays still. The three marks are the only motion.
 * This is not a scene template, and it is not a logo wall.
 */
export const IconStaggerPreview = ({
  eyebrow,
  title,
  emphasis,
  gloss,
  items,
}: IconStaggerContent) => {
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
        <IconStagger items={items} />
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
