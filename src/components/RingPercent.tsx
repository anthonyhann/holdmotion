import {useCurrentFrame} from "remotion";
import {assertCountSource} from "../motion/count";
import {
  RING_BOX,
  RING_CENTER,
  RING_CLOCK,
  RING_RADIUS,
  RING_STROKE,
  ringAt,
  ringCircumference,
  ringDashOffset,
  ringSlots,
} from "../motion/ring";
import {text} from "../text";
import {tokens} from "../tokens";

export type RingPercentProps = {
  percent: number;
  source: string;
  startFrame?: number;
};

/**
 * One sourced percent, drawn as a flat ring that fills along the arc.
 * ring-settle only. The integer is the count readout of that same fill.
 * The CountUp row is not placed in the hole: that row is a label plus a
 * source, and this hole only holds the readout. The source stays under the ring.
 * No bar, no calendar, no formula, no second percent.
 */
export const RingPercent = ({
  percent,
  source,
  startFrame = RING_CLOCK.startFrame,
}: RingPercentProps) => {
  const frame = useCurrentFrame();
  assertCountSource(source);
  const value = ringAt(frame, percent, startFrame);
  const slots = ringSlots(percent);
  const circumference = ringCircumference();
  return (
    <div style={{marginTop: 48, maxWidth: tokens.measure}}>
      <div style={{position: "relative", width: RING_BOX, height: RING_BOX}}>
        <svg width={RING_BOX} height={RING_BOX} viewBox={`0 0 ${RING_BOX} ${RING_BOX}`}>
          <g transform={`rotate(-90 ${RING_CENTER} ${RING_CENTER})`}>
            <circle
              cx={RING_CENTER}
              cy={RING_CENTER}
              r={RING_RADIUS}
              fill="none"
              stroke={tokens.color.line}
              strokeWidth={RING_STROKE}
            />
            {value > 0 ? (
              <circle
                cx={RING_CENTER}
                cy={RING_CENTER}
                r={RING_RADIUS}
                fill="none"
                stroke={tokens.color.glint}
                strokeWidth={RING_STROKE}
                strokeDasharray={`${circumference} ${circumference}`}
                strokeDashoffset={ringDashOffset(value)}
                strokeLinecap="butt"
              />
            ) : null}
          </g>
        </svg>
        <div
          style={{
            position: "absolute",
            left: 0,
            top: 0,
            width: RING_BOX,
            height: RING_BOX,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <span style={{display: "flex", alignItems: "baseline"}}>
            <span
              style={{
                ...text(
                  tokens.type.list,
                  tokens.type.listWeight,
                  tokens.color.glint,
                  1,
                ),
                minWidth: `${slots}ch`,
                textAlign: "right",
              }}
            >
              {value}
            </span>
            <span
              style={text(
                tokens.type.list,
                tokens.type.listWeight,
                tokens.color.mist,
                1,
              )}
            >
              %
            </span>
          </span>
        </div>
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
