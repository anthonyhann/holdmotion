import {useCurrentFrame} from "remotion";
import {beatMark, beatShift, beatVisible} from "../motion/stagger";
import {text} from "../text";
import {tokens} from "../tokens";

export type StaggerListProps = {
  items: readonly string[];
  markWidth: number;
};

const indexLabel = (index: number) => String(index + 1).padStart(2, "0");

/**
 * Reserved tracks from the first frame. Each line locks in on its beat.
 * The move is horizontal. Indices stay quiet, never the hold color.
 */
export const StaggerList = ({items, markWidth}: StaggerListProps) => {
  const frame = useCurrentFrame();
  if (items.length > 3) {
    throw new Error("StaggerList keeps at most three lines");
  }
  return (
    <div style={{display: "flex", flexDirection: "column"}}>
      {items.map((item, index) => {
        const visible = beatVisible(frame, index);
        const shift = beatShift(frame, index);
        const mark = beatMark(frame, index, markWidth);
        const slide = visible ? `translateX(${shift}px)` : undefined;
        return (
          <div
            key={`${index}-${item}`}
            style={{
              height: 104,
              display: "flex",
              flexDirection: "column",
              justifyContent: "flex-end",
            }}
          >
            <div
              style={{
                display: "grid",
                gridTemplateColumns: `36px ${markWidth}px minmax(0, 1fr)`,
                columnGap: 24,
                alignItems: "baseline",
                minHeight: 48,
                marginBottom: 16,
              }}
            >
              <span
                style={{
                  ...text(
                    tokens.type.index,
                    tokens.type.indexWeight,
                    tokens.color.quiet,
                  ),
                  transform: slide,
                }}
              >
                {visible ? indexLabel(index) : ""}
              </span>
              <span
                style={{
                  display: "block",
                  width: visible ? mark : 0,
                  height: tokens.hairline * 2,
                  backgroundColor: tokens.color.line,
                  justifySelf: "start",
                  alignSelf: "center",
                }}
              />
              <span
                style={{
                  ...text(
                    tokens.type.list,
                    tokens.type.listWeight,
                    tokens.color.glint,
                    1.3,
                  ),
                  transform: slide,
                  whiteSpace: "nowrap",
                }}
              >
                {visible ? item : ""}
              </span>
            </div>
            <div
              style={{
                height: tokens.hairline,
                backgroundColor: tokens.color.line,
              }}
            />
          </div>
        );
      })}
    </div>
  );
};
