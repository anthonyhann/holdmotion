import {SafeFrame} from "../../components/SafeFrame";
import {TypeLockup} from "../../components/TypeLockup";
import type {DataCompareProps} from "../../content/schemas";
import {text} from "../../text";
import {tokens} from "../../tokens";

/** Bars are present from the first frame. Only the hero title locks. */
export const DataCompare = ({
  eyebrow,
  index,
  title,
  emphasis,
  gloss,
  source,
  rows,
}: DataCompareProps) => {
  const max = Math.max(...rows.map((row) => row.value));
  return (
    <SafeFrame>
      <div style={{height: "100%", display: "flex", flexDirection: "column"}}>
        <TypeLockup
          eyebrow={eyebrow}
          index={index}
          title={title}
          emphasis={emphasis}
          gloss={gloss}
        />
        <div style={{marginTop: 48, maxWidth: tokens.measure}}>
          {rows.map((row, rowIndex) => {
            const width = Math.round((row.value / max) * tokens.measure);
            return (
              <div key={`${rowIndex}-${row.label}`} style={{marginBottom: 28}}>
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
                      tokens.color.glint,
                      1.2,
                    )}
                  >
                    {row.label}
                  </span>
                  <span
                    style={text(
                      tokens.type.list,
                      tokens.type.listWeight,
                      tokens.color.mist,
                      1.2,
                    )}
                  >
                    {row.value}
                  </span>
                </div>
                <div
                  style={{
                    marginTop: 12,
                    height: 8,
                    backgroundColor: tokens.color.line,
                  }}
                >
                  <div
                    style={{
                      width,
                      height: 8,
                      backgroundColor: tokens.color.glint,
                    }}
                  />
                </div>
              </div>
            );
          })}
          <p
            style={{
              ...text(
                tokens.type.gloss,
                tokens.type.glossWeight,
                tokens.color.mist,
                1.4,
              ),
              marginTop: 8,
            }}
          >
            {source}
          </p>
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
