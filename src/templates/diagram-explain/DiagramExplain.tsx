import {useCurrentFrame} from "remotion";
import {SafeFrame} from "../../components/SafeFrame";
import {TypeLockup} from "../../components/TypeLockup";
import type {DiagramExplainProps} from "../../content/schemas";
import {text} from "../../text";
import {tokens} from "../../tokens";
import {
  FLOW,
  MATRIX,
  VENN,
  cellShift,
  cellVisible,
  flowLabelShift,
  flowLabelVisible,
  matrixIndex,
  overlapRevealed,
  stemReach,
  vennLayout,
} from "./diagram.ts";

const line = tokens.color.line;
const hair = tokens.hairline;
const indexLabel = (index: number) => String(index + 1).padStart(2, "0");

/**
 * Three reserved nodes. Each sentence locks in on its beat.
 * The stem into a node grows on that same beat. There is no second list.
 */
const FlowDiagram = ({
  frame,
  steps,
}: {
  frame: number;
  steps: readonly [string, string, string];
}) => {
  return (
    <div style={{width: tokens.measure, flexShrink: 0}}>
      {steps.map((step, index) => {
        const visible = flowLabelVisible(frame, index);
        const shift = flowLabelShift(frame, index);
        return (
          <div key={`${index}-${step}`}>
            {index > 0 ? (
              <div style={{position: "relative", height: FLOW.stem}}>
                <div
                  style={{
                    position: "absolute",
                    left: tokens.measure / 2 - hair,
                    top: 0,
                    width: hair * 2,
                    height: stemReach(frame, index),
                    backgroundColor: line,
                  }}
                />
              </div>
            ) : null}
            <div
              style={{
                height: FLOW.boxH,
                boxSizing: "border-box",
                border: `${hair}px solid ${line}`,
                display: "flex",
                alignItems: "center",
                paddingLeft: 20,
                paddingRight: 20,
                gap: 24,
                overflow: "hidden",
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
              <span
                style={{
                  ...text(
                    tokens.type.list,
                    tokens.type.listWeight,
                    tokens.color.glint,
                    1.2,
                  ),
                  transform: visible ? `translateX(${shift}px)` : undefined,
                  whiteSpace: "nowrap",
                }}
              >
                {visible ? step : ""}
              </span>
            </div>
          </div>
        );
      })}
    </div>
  );
};

const axisStyle = text(tokens.type.index, tokens.type.indexWeight, tokens.color.quiet);

/**
 * One 2×2. Axes stay. Cell phrases lock in reading order on the stagger beat.
 * This is not a pair of bars.
 */
const MatrixDiagram = ({
  frame,
  cols,
  rows,
  cells,
}: {
  frame: number;
  cols: readonly [string, string];
  rows: readonly [string, string];
  cells: readonly [string, string, string, string];
}) => {
  return (
    <div style={{width: tokens.measure, flexShrink: 0}}>
      <div style={{display: "flex", height: MATRIX.headH, alignItems: "flex-end"}}>
        <div style={{width: MATRIX.labelW, flexShrink: 0}} />
        {cols.map((col) => (
          <div
            key={col}
            style={{
              width: MATRIX.cellW,
              marginLeft: MATRIX.gap,
              paddingLeft: 21,
              boxSizing: "border-box",
              ...axisStyle,
            }}
          >
            {col}
          </div>
        ))}
      </div>
      {rows.map((row, rowIndex) => (
        <div
          key={row}
          style={{
            display: "flex",
            height: MATRIX.cellH,
            borderTop: `${hair}px solid ${line}`,
          }}
        >
          <div
            style={{
              width: MATRIX.labelW,
              flexShrink: 0,
              display: "flex",
              alignItems: "center",
              ...axisStyle,
            }}
          >
            {row}
          </div>
          {cols.map((col, colIndex) => {
            const index = matrixIndex(rowIndex, colIndex);
            const visible = cellVisible(frame, index);
            const shift = cellShift(frame, index);
            return (
              <div
                key={`${row}-${col}`}
                style={{
                  width: MATRIX.cellW,
                  marginLeft: MATRIX.gap,
                  boxSizing: "border-box",
                  borderLeft: `${hair}px solid ${line}`,
                  display: "flex",
                  alignItems: "center",
                  paddingLeft: 20,
                  overflow: "hidden",
                }}
              >
                <span
                  style={{
                    ...text(
                      tokens.type.list,
                      tokens.type.listWeight,
                      tokens.color.glint,
                      1.2,
                    ),
                    transform: visible ? `translateX(${shift}px)` : undefined,
                    whiteSpace: "nowrap",
                  }}
                >
                  {visible ? cells[index] : ""}
                </span>
              </div>
            );
          })}
        </div>
      ))}
      <div style={{height: hair, backgroundColor: line}} />
    </div>
  );
};

const vennWord = (color: string) =>
  text(tokens.type.list, tokens.type.listWeight, color, 1);

/**
 * Two hairline circles. Only the lens reveals.
 * The name of that reveal is venn-overlap-reveal. The circles are not spheres.
 */
const VennDiagram = ({
  frame,
  left,
  right,
  overlap,
}: {
  frame: number;
  left: string;
  right: string;
  overlap: string;
}) => {
  const layout = vennLayout();
  const revealed = overlapRevealed(frame);
  const wordTop = layout.cy - tokens.type.list / 2;
  return (
    <div
      style={{
        position: "relative",
        width: VENN.stageWidth,
        height: VENN.stageHeight,
        flexShrink: 0,
      }}
    >
      <svg
        width={VENN.stageWidth}
        height={VENN.stageHeight}
        viewBox={`0 0 ${VENN.stageWidth} ${VENN.stageHeight}`}
      >
        <defs>
          <clipPath id="diagram-venn-reveal">
            <rect x={layout.lensLeft} y={0} width={revealed} height={VENN.stageHeight} />
          </clipPath>
        </defs>
        {revealed > 0 ? (
          <path d={layout.path} fill={line} clipPath="url(#diagram-venn-reveal)" />
        ) : null}
        <circle
          cx={layout.left}
          cy={layout.cy}
          r={VENN.radius}
          fill="none"
          stroke={line}
          strokeWidth={hair}
        />
        <circle
          cx={layout.right}
          cy={layout.cy}
          r={VENN.radius}
          fill="none"
          stroke={line}
          strokeWidth={hair}
        />
      </svg>
      <div
        style={{
          position: "absolute",
          left: layout.leftLabel - 48,
          top: wordTop,
          width: 96,
          textAlign: "center",
          ...vennWord(tokens.color.glint),
          whiteSpace: "nowrap",
        }}
      >
        {left}
      </div>
      <div
        style={{
          position: "absolute",
          left: layout.rightLabel - 48,
          top: wordTop,
          width: 96,
          textAlign: "center",
          ...vennWord(tokens.color.glint),
          whiteSpace: "nowrap",
        }}
      >
        {right}
      </div>
      {revealed > 0 ? (
        <div
          style={{
            position: "absolute",
            left: layout.lensLeft,
            top: wordTop,
            width: revealed,
            height: tokens.type.list,
            overflow: "hidden",
          }}
        >
          <div
            style={{
              width: layout.lensW,
              textAlign: "center",
              ...vennWord(tokens.color.glint),
              whiteSpace: "nowrap",
            }}
          >
            {overlap}
          </div>
        </div>
      ) : null}
    </div>
  );
};

/**
 * One relationship, drawn as a flow, a matrix, or a Venn.
 * The title stays put. There is no second motion, and no sourced-number chart.
 */
export const DiagramExplain = (props: DiagramExplainProps) => {
  const frame = useCurrentFrame();
  return (
    <SafeFrame>
      <div style={{height: "100%", display: "flex", flexDirection: "column"}}>
        <TypeLockup
          eyebrow={props.eyebrow}
          index={props.index}
          title={props.title}
          emphasis={props.emphasis}
          gloss={props.gloss}
          motion={false}
        />
        <div style={{marginTop: 40, maxWidth: tokens.measure}}>
          {props.diagram === "flow" ? (
            <FlowDiagram frame={frame} steps={props.steps} />
          ) : null}
          {props.diagram === "matrix" ? (
            <MatrixDiagram
              frame={frame}
              cols={props.cols}
              rows={props.rows}
              cells={props.cells}
            />
          ) : null}
          {props.diagram === "venn" ? (
            <VennDiagram
              frame={frame}
              left={props.left}
              right={props.right}
              overlap={props.overlap}
            />
          ) : null}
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
