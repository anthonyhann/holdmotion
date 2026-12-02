import type {CaptionLayerProps} from "../content/schemas";
import {useHoldFont} from "../fonts";
import {text} from "../text";
import {tokens} from "../tokens";

/** One line in the bottom 144px band. It does not lock to a voice file. */
export const CaptionLayer = ({text: line}: CaptionLayerProps) => {
  useHoldFont();
  return (
    <div
      style={{
        position: "absolute",
        left: tokens.safe.x,
        width: tokens.measure,
        bottom: 0,
        height: tokens.safe.bottom,
        display: "flex",
        alignItems: "center",
      }}
    >
      <p
        style={{
          ...text(
            tokens.type.gloss,
            tokens.type.glossWeight,
            tokens.color.glint,
            1.3,
          ),
          whiteSpace: "nowrap",
        }}
      >
        {line}
      </p>
    </div>
  );
};
