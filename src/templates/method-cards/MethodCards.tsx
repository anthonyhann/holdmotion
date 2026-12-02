import {SafeFrame} from "../../components/SafeFrame";
import {TypeLockup} from "../../components/TypeLockup";
import type {MethodCardsProps} from "../../content/schemas";
import {text} from "../../text";
import {tokens} from "../../tokens";

const indexLabel = (index: number) => String(index + 1).padStart(2, "0");

/** Cards are on screen from the first frame. Only the hero title locks. */
export const MethodCards = ({
  eyebrow,
  index,
  title,
  emphasis,
  gloss,
  points,
}: MethodCardsProps) => {
  return (
    <SafeFrame>
      <div style={{height: "100%", display: "flex", flexDirection: "column"}}>
        <TypeLockup
          eyebrow={eyebrow}
          index={index}
          title={title}
          emphasis={emphasis}
          gloss={gloss}
        />
        <div
          style={{
            marginTop: 48,
            maxWidth: tokens.measure,
            display: "flex",
            flexDirection: "column",
            gap: 18,
          }}
        >
          {points.map((point, pointIndex) => (
            <div
              key={`${pointIndex}-${point}`}
              style={{
                border: `${tokens.hairline}px solid ${tokens.color.line}`,
                borderRadius: tokens.radius.media,
                minHeight: 92,
                padding: "20px 24px",
                display: "flex",
                alignItems: "baseline",
                gap: 28,
              }}
            >
              <span
                style={text(
                  tokens.type.index,
                  tokens.type.indexWeight,
                  tokens.color.quiet,
                )}
              >
                {indexLabel(pointIndex)}
              </span>
              <span
                style={text(
                  tokens.type.list,
                  tokens.type.listWeight,
                  tokens.color.glint,
                  1.3,
                )}
              >
                {point}
              </span>
            </div>
          ))}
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
