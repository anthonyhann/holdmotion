import {useCurrentFrame} from "remotion";
import {
  COUNT_CLOCK,
  assertCountCopy,
  assertCountSource,
  countAt,
  countSlots,
} from "../motion/count";
import {text} from "../text";
import {tokens} from "../tokens";

export type CountUpProps = {
  from: number;
  to: number;
  source: string;
  label: string;
  startFrame?: number;
};

/**
 * One sourced integer, counted in place.
 * count-settle only. The source line is on screen for every frame.
 * No ring, no bar, no fade, no shift. Lock yellow stays on the caller's title.
 */
export const CountUp = ({
  from,
  to,
  source,
  label,
  startFrame = COUNT_CLOCK.startFrame,
}: CountUpProps) => {
  const frame = useCurrentFrame();
  assertCountSource(source);
  assertCountCopy(label, "label");
  const value = countAt(frame, from, to, startFrame);
  const slots = countSlots(from, to);
  return (
    <div style={{marginTop: 48, maxWidth: tokens.measure}}>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "baseline",
          gap: 24,
        }}
      >
        <span
          style={text(
            tokens.type.list,
            tokens.type.listWeight,
            tokens.color.mist,
            1.2,
          )}
        >
          {label}
        </span>
        <span
          style={{
            ...text(
              tokens.type.list,
              tokens.type.listWeight,
              tokens.color.glint,
              1.2,
            ),
            minWidth: `${slots}ch`,
            textAlign: "right",
          }}
        >
          {value}
        </span>
      </div>
      <p
        style={{
          ...text(
            tokens.type.gloss,
            tokens.type.glossWeight,
            tokens.color.mist,
            1.4,
          ),
          marginTop: 28,
        }}
      >
        {source}
      </p>
    </div>
  );
};
