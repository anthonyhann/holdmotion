import {useCurrentFrame} from "remotion";
import {SafeFrame} from "../../components/SafeFrame";
import {TypeLockup} from "../../components/TypeLockup";
import type {PageScrollProps} from "../../content/schemas";
import {text} from "../../text";
import {tokens} from "../../tokens";
import {PAGE, scrollOffset, windowHeight} from "./scroll.ts";

const line = tokens.color.line;
const hair = tokens.hairline;
const indexLabel = (index: number) => String(index + 1).padStart(2, "0");

/**
 * One page scrolls up through a fixed window and then holds.
 * The window is open from frame 0. Points ride the page; they do not fade,
 * type on, or lock in sideways. The frame itself does not pan.
 */
export const PageScroll = (props: PageScrollProps) => {
  const frame = useCurrentFrame();
  const offset = scrollOffset(frame);
  const height = windowHeight();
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
        <div
          style={{
            marginTop: 40,
            width: tokens.measure,
            height,
            overflow: "hidden",
            flexShrink: 0,
            boxSizing: "content-box",
            border: `${hair}px solid ${line}`,
          }}
        >
          <div style={{transform: `translateY(${height - offset}px)`}}>
            {props.points.map((point, index) => (
              <div
                key={`${index}-${point}`}
                style={{
                  height: PAGE.row,
                  boxSizing: "border-box",
                  borderTop: index > 0 ? `${hair}px solid ${line}` : undefined,
                  display: "flex",
                  alignItems: "center",
                  paddingLeft: 20,
                  gap: 24,
                }}
              >
                <span
                  style={{
                    ...text(
                      tokens.type.index,
                      tokens.type.indexWeight,
                      tokens.color.quiet,
                    ),
                    width: 48,
                    flexShrink: 0,
                  }}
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
                    whiteSpace: "nowrap",
                  }}
                >
                  {point}
                </span>
              </div>
            ))}
          </div>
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
