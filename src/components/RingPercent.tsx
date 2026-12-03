import {useCurrentFrame} from "remotion";
import {
  RING_CLOCK,
  RING_SIZE,
  RING_STROKE,
  arcLength,
  assertRingCopy,
  assertRingSource,
  percentAt,
  percentSlots,
  ringCircumference,
  ringRadius,
} from "../motion/ring";
import {text} from "../text";
import {tokens} from "../tokens";

export type RingPercentProps = {
  to: number;
  source: string;
  label: string;
  startFrame?: number;
};

/**
 * One sourced percent on a ring.
 * arc-settle only. The track and the source line are on screen for every frame.
 * The arc and the percent are the same sweep. No bar, no fade, no shift.
 * Lock yellow stays on the caller's title.
 */
export const RingPercent = ({
  to,
  source,
  label,
  startFrame = RING_CLOCK.startFrame,
}: RingPercentProps) => {
  const frame = useCurrentFrame();
  assertRingSource(source);
  assertRingCopy(label, "label");
  const value = percentAt(frame, to, startFrame);
  const slots = percentSlots(to);
  const center = RING_SIZE / 2;
  const radius = ringRadius();
  const length = arcLength(value);
  const circumference = ringCircumference();
  return (
    <div style={{marginTop: 48, maxWidth: tokens.measure}}>
      <div style={{position: "relative", width: RING_SIZE, height: RING_SIZE}}>
        <svg
          width={RING_SIZE}
          height={RING_SIZE}
          style={{display: "block", overflow: "visible"}}
        >
          <circle
            cx={center}
            cy={center}
            r={radius}
            fill="none"
            stroke={tokens.color.line}
            strokeWidth={RING_STROKE}
          />
          <circle
            cx={center}
            cy={center}
            r={radius}
            fill="none"
            stroke={tokens.color.glint}
            strokeWidth={RING_STROKE}
            strokeLinecap="butt"
            strokeDasharray={`${length} ${circumference}`}
            transform={`rotate(-90 ${center} ${center})`}
          />
        </svg>
        <div
          style={{
            position: "absolute",
            left: 0,
            right: 0,
            top: 0,
            bottom: 0,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <span
            style={{
              ...text(
                tokens.type.list,
                tokens.type.listWeight,
                tokens.color.glint,
                1,
              ),
              minWidth: `${slots + 1}ch`,
              textAlign: "center",
            }}
          >
            {value}%
          </span>
        </div>
      </div>
      <p
        style={{
          ...text(
            tokens.type.list,
            tokens.type.listWeight,
            tokens.color.mist,
            1.2,
          ),
          marginTop: 28,
        }}
      >
        {label}
      </p>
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
