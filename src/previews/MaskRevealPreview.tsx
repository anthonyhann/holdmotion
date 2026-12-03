import {MaskReveal} from "../components/MaskReveal";
import {SafeFrame} from "../components/SafeFrame";
import type {MaskRevealContent} from "../content/schemas";
import {MASK_PANEL} from "../motion/mask";
import {splitEmphasis} from "../motion/emphasis";
import {text} from "../text";
import {tokens} from "../tokens";

const ruleWidths = [220, 420, 300] as const;
const ruleTops = [72, 120, 168] as const;

/**
 * A ruled block drawn for this proof. Not a product screen, not a device.
 * Rules stay on the line color. One vertical stroke is glint. No hold color.
 */
const RuledPicture = () => {
  return (
    <div
      style={{
        position: "relative",
        width: MASK_PANEL.width,
        height: MASK_PANEL.picture,
      }}
    >
      <div
        style={{
          position: "absolute",
          inset: 0,
          border: `${tokens.hairline}px solid ${tokens.color.line}`,
        }}
      />
      <div
        style={{
          position: "absolute",
          left: 28,
          top: 36,
          width: tokens.hairline,
          height: 176,
          backgroundColor: tokens.color.glint,
        }}
      />
      {ruleTops.map((top, index) => (
        <div
          key={top}
          style={{
            position: "absolute",
            left: 28,
            top,
            width: ruleWidths[index],
            height: tokens.hairline,
            backgroundColor: tokens.color.line,
          }}
        />
      ))}
    </div>
  );
};

/**
 * Proof composition for the MaskReveal component.
 * One wipe uncovers a picture and one line. It is not a scene template.
 */
export const MaskRevealPreview = ({
  eyebrow,
  line,
  emphasis,
  wipe,
}: MaskRevealContent) => {
  const parts = splitEmphasis(line, emphasis);
  return (
    <SafeFrame>
      <p
        style={text(
          tokens.type.eyebrow,
          tokens.type.eyebrowWeight,
          tokens.color.mist,
          1.2,
          tokens.type.eyebrowTracking,
        )}
      >
        {eyebrow}
      </p>
      <div style={{marginTop: 22}}>
        <MaskReveal
          wipe={wipe}
          width={MASK_PANEL.width}
          height={MASK_PANEL.height}
          startFrame={0}
        >
          <RuledPicture />
          <p
            style={{
              ...text(
                tokens.type.hero,
                tokens.type.heroWeight,
                tokens.color.glint,
                1.02,
              ),
              marginTop: MASK_PANEL.gap,
            }}
          >
            {parts.map((part, partIndex) => (
              <span
                key={`${part.hold}-${partIndex}`}
                style={part.hold ? {color: tokens.color.hold} : undefined}
              >
                {part.text}
              </span>
            ))}
          </p>
        </MaskReveal>
      </div>
    </SafeFrame>
  );
};
