import {useCurrentFrame} from "remotion";
import {glyphsAt, type TypewriterReveal, type TypewriterUnit} from "../motion/typewriter";
import {tokens} from "../tokens";

export type TypewriterLineProps = {
  text: string;
  emphasis?: string;
  reveal: TypewriterReveal;
  unit?: TypewriterUnit;
  startFrame: number;
};

/**
 * One line, revealed in place.
 * type-on shows the real unit when its step arrives.
 * scramble-resolve shows a fixed glyph until that same step locks.
 * Hold color is only for a resolved emphasis character.
 */
export const TypewriterLine = ({
  text,
  emphasis,
  reveal,
  unit = "char",
  startFrame,
}: TypewriterLineProps) => {
  const frame = useCurrentFrame();
  const glyphs = glyphsAt(frame, text, emphasis, reveal, unit, startFrame);
  return (
    <>
      {glyphs.map((item, index) => (
        <span
          key={index}
          style={item.hold ? {color: tokens.color.hold} : undefined}
        >
          {item.glyph}
        </span>
      ))}
    </>
  );
};
