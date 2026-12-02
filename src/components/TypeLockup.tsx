import type {TitleLockProps} from "../content/schemas";
import {splitEmphasis} from "../motion/emphasis";
import {useLockShift} from "../motion/lockShift";
import {text} from "../text";
import {tokens} from "../tokens";

export const TypeLockup = ({
  eyebrow,
  index,
  title,
  emphasis,
  gloss,
  titleSize = tokens.type.hero,
  motion = true,
  shift,
}: TitleLockProps & {titleSize?: number; motion?: boolean; shift?: number}) => {
  const {x: lockShift} = useLockShift();
  const x = shift !== undefined ? shift : motion ? lockShift : 0;
  const parts = splitEmphasis(title, emphasis);
  return (
    <div>
      <div style={{display: "flex", alignItems: "baseline", gap: 28}}>
        {index ? (
          <p
            style={text(
              tokens.type.index,
              tokens.type.indexWeight,
              tokens.color.quiet,
            )}
          >
            {index}
          </p>
        ) : null}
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
      </div>
      <h1
        style={{
          ...text(titleSize, tokens.type.heroWeight, tokens.color.glint, 1.02),
          marginTop: 22,
          transform: `translateX(${x}px)`,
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
      </h1>
      <p
        style={{
          ...text(
            tokens.type.gloss,
            tokens.type.glossWeight,
            tokens.color.mist,
            1.4,
          ),
          marginTop: 28,
          maxWidth: tokens.measure,
        }}
      >
        {gloss}
      </p>
    </div>
  );
};
