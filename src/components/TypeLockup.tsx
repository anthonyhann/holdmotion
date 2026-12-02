import {splitEmphasis} from "../motion/emphasis";
import {useLockShift} from "../motion/lockShift";
import {text} from "../text";
import {tokens} from "../tokens";
import type {TitleLockProps} from "../content/schemas";

export const TypeLockup = ({
  kicker,
  aside,
  title,
  emphasis,
  deck,
  titleSize = 156,
}: TitleLockProps & {titleSize?: number}) => {
  const {x} = useLockShift();
  const parts = splitEmphasis(title, emphasis);
  return (
    <div>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "baseline",
        }}
      >
        <p style={text(22, 450, tokens.color.mist)}>{kicker}</p>
        {aside ? <p style={text(22, 450, tokens.color.quiet)}>{aside}</p> : null}
      </div>
      <h1
        style={{
          ...text(titleSize, 560, tokens.color.glint, 1.02),
          marginTop: 28,
          transform: `translateX(${x}px)`,
        }}
      >
        {parts.map((part, index) => (
          <span
            key={`${part.hold}-${index}`}
            style={part.hold ? {color: tokens.color.hold} : undefined}
          >
            {part.text}
          </span>
        ))}
      </h1>
      <div
        style={{
          width: 72,
          height: 1,
          backgroundColor: tokens.color.line,
          marginTop: 32,
        }}
      />
      <p
        style={{
          ...text(30, 420, tokens.color.mist, 1.45),
          marginTop: 24,
          maxWidth: 920,
        }}
      >
        {deck}
      </p>
    </div>
  );
};
