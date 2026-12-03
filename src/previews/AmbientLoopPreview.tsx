import {AbsoluteFill} from "remotion";
import {AmbientLoop} from "../components/AmbientLoop";
import type {AmbientLoopContent} from "../content/schemas";
import {useHoldFont} from "../fonts";
import {splitEmphasis} from "../motion/emphasis";
import {text} from "../text";
import {tokens} from "../tokens";

/**
 * Proof composition for the looping field.
 * The sentence stays still, so the field can loop under it.
 * Lock yellow is only on one word. This is not a scene template.
 */
export const AmbientLoopPreview = ({
  eyebrow,
  line,
  emphasis,
}: AmbientLoopContent) => {
  useHoldFont();
  const parts = splitEmphasis(line, emphasis);
  return (
    <AbsoluteFill
      style={{
        backgroundColor: tokens.color.field,
        fontFamily: tokens.fontFamily,
        fontSynthesis: "none",
      }}
    >
      <div
        style={{
          position: "absolute",
          top: 0,
          right: 0,
          left: 0,
          bottom: tokens.safe.bottom,
          overflow: "hidden",
        }}
      >
        <AmbientLoop>
          <div
            style={{
              position: "absolute",
              left: tokens.safe.x,
              right: tokens.safe.x,
              top: tokens.safe.top,
            }}
          >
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
            <p
              style={{
                ...text(
                  tokens.type.hero,
                  tokens.type.heroWeight,
                  tokens.color.glint,
                  1.02,
                ),
                marginTop: 22,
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
          </div>
        </AmbientLoop>
      </div>
    </AbsoluteFill>
  );
};
