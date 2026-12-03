import {useCurrentFrame} from "remotion";
import {SafeFrame} from "../../components/SafeFrame";
import {StaggerList} from "../../components/StaggerList";
import {TypeLockup} from "../../components/TypeLockup";
import type {UiFeatureWalkProps} from "../../content/schemas";
import {text} from "../../text";
import {tokens} from "../../tokens";
import {
  CELL_GAP,
  CELL_H,
  CELL_OUTER,
  TICK,
  UI_MARK,
  segmentMark,
  sheetOpen,
  sheetSlot,
  stepLit,
  stepProgress,
  stepReach,
  tickCenter,
} from "./walk.ts";

const indexLabel = (index: number) => String(index + 1).padStart(2, "0");

const line = tokens.color.line;
const hair = tokens.hairline;

/**
 * A flat sheet in the text column.
 * The border is reserved from the first frame. Its height locks open on beat 0.
 * There is no bezel, and no second list outside the sheet.
 */
const OverlaySheet = ({
  frame,
  points,
}: {
  frame: number;
  points: readonly string[];
}) => {
  const slot = sheetSlot(points.length);
  return (
    <div
      style={{
        width: tokens.measure,
        height: slot + hair * 2,
        boxSizing: "border-box",
        border: `${hair}px solid ${line}`,
        overflow: "hidden",
        flexShrink: 0,
      }}
    >
      <div style={{height: sheetOpen(frame, points.length), overflow: "hidden"}}>
        <StaggerList items={points} markWidth={UI_MARK} />
      </div>
    </div>
  );
};

/**
 * Three segments, one selection.
 * The indexes stay on screen. Only the selected edge uses the beat mark.
 */
const SegmentSwitch = ({
  frame,
  count,
}: {
  frame: number;
  count: number;
}) => {
  return (
    <div style={{display: "flex", gap: CELL_GAP, width: tokens.measure, flexShrink: 0}}>
      {Array.from({length: count}, (_, index) => (
        <div
          key={index}
          style={{
            width: CELL_OUTER,
            height: CELL_H,
            boxSizing: "border-box",
            border: `${hair}px solid ${line}`,
            position: "relative",
            display: "flex",
            alignItems: "center",
            paddingLeft: 20,
          }}
        >
          <span
            style={text(tokens.type.index, tokens.type.indexWeight, tokens.color.quiet)}
          >
            {indexLabel(index)}
          </span>
          <div
            style={{
              position: "absolute",
              left: hair,
              bottom: hair,
              height: hair * 2,
              width: segmentMark(frame, index, count),
              backgroundColor: line,
            }}
          />
        </div>
      ))}
    </div>
  );
};

/**
 * Steps stay indicated once the line reaches them.
 * The track is reserved. The indexes do not move, and they are not the hold color.
 */
const StepMarks = ({frame, count}: {frame: number; count: number}) => {
  const track = stepReach(count - 1, count);
  return (
    <div style={{width: tokens.measure, flexShrink: 0}}>
      <div style={{display: "flex", gap: CELL_GAP}}>
        {Array.from({length: count}, (_, index) => (
          <div
            key={index}
            style={{
              width: CELL_OUTER,
              height: 28,
              boxSizing: "border-box",
              display: "flex",
              alignItems: "center",
              paddingLeft: 20,
            }}
          >
            <span
              style={text(
                tokens.type.index,
                tokens.type.indexWeight,
                tokens.color.quiet,
              )}
            >
              {indexLabel(index)}
            </span>
          </div>
        ))}
      </div>
      <div style={{position: "relative", height: 16, marginTop: 8}}>
        <div
          style={{
            position: "absolute",
            left: 0,
            top: 7,
            width: track,
            height: hair,
            backgroundColor: line,
          }}
        />
        <div
          style={{
            position: "absolute",
            left: 0,
            top: 6,
            width: stepProgress(frame, count),
            height: hair * 2,
            backgroundColor: line,
          }}
        />
        {Array.from({length: count}, (_, index) => {
          const lit = stepLit(frame, index, count);
          return (
            <div
              key={index}
              style={{
                position: "absolute",
                left: tickCenter(index, count) - TICK / 2,
                top: 2,
                width: TICK,
                height: TICK,
                boxSizing: "border-box",
                border: `${hair}px solid ${line}`,
                backgroundColor: lit ? line : tokens.color.field,
              }}
            />
          );
        })}
      </div>
    </div>
  );
};

/**
 * Generic UI layer for one feature walk.
 * Title stays put. The one motion is stagger-beat, reused through StaggerList.
 */
export const UiFeatureWalk = ({
  eyebrow,
  index,
  title,
  emphasis,
  gloss,
  walk,
  points,
  bare = false,
}: UiFeatureWalkProps & {
  /** Skip SafeFrame when the caller already supplies the screen. */
  bare?: boolean;
}) => {
  const frame = useCurrentFrame();
  const column = (
      <div style={{height: "100%", display: "flex", flexDirection: "column"}}>
        <TypeLockup
          eyebrow={eyebrow}
          index={index}
          title={title}
          emphasis={emphasis}
          gloss={gloss}
          motion={false}
        />
        <div style={{marginTop: 40, maxWidth: tokens.measure}}>
          {walk === "overlay" ? <OverlaySheet frame={frame} points={points} /> : null}
          {walk === "segment" ? (
            <SegmentSwitch frame={frame} count={points.length} />
          ) : null}
          {walk === "steps" ? <StepMarks frame={frame} count={points.length} /> : null}
        </div>
        {walk === "overlay" ? null : (
          <div style={{marginTop: 32, maxWidth: tokens.measure}}>
            <StaggerList items={points} markWidth={UI_MARK} />
          </div>
        )}
        <div
          style={{
            marginTop: "auto",
            height: tokens.hairline,
            backgroundColor: tokens.color.line,
          }}
        />
      </div>
  );
  if (bare) {
    return column;
  }
  return <SafeFrame>{column}</SafeFrame>;
};
