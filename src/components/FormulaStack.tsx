import {useCurrentFrame} from "remotion";
import {
  FORMULA_LAYOUT,
  assertFormulaResult,
  assertFormulaSource,
  assertFormulaTerms,
  sumAt,
  sumSlots,
  termAt,
  termSlots,
  type FormulaTerm,
} from "../motion/formula";
import {text} from "../text";
import {tokens} from "../tokens";

export type FormulaStackProps = {
  terms: readonly FormulaTerm[];
  result: string;
  source: string;
  startFrame?: number;
};

/**
 * One sourced addition. Terms reveal on the stagger beat.
 * sum-settle only. The total is the sum of the integers already drawn.
 * CountUp is a 48-frame count plus its own source line, so it is not
 * placed on this total. The source stays under the stack.
 * No ring, no calendar, no second total.
 */
export const FormulaStack = ({
  terms,
  result,
  source,
  startFrame = 0,
}: FormulaStackProps) => {
  const frame = useCurrentFrame();
  assertFormulaSource(source);
  assertFormulaTerms(terms);
  assertFormulaResult(result, terms);
  const total = sumAt(frame, terms, startFrame);
  const totalSlots = sumSlots(terms);
  return (
    <div style={{marginTop: FORMULA_LAYOUT.marginTop, width: tokens.measure}}>
      {terms.map((term, index) => {
        const shown = termAt(frame, index, terms, startFrame);
        return (
          <div
            key={term.label}
            style={{
              height: FORMULA_LAYOUT.row,
              display: "flex",
              alignItems: "center",
            }}
          >
            <span
              style={{
                ...text(tokens.type.list, tokens.type.listWeight, tokens.color.mist, 1),
                width: FORMULA_LAYOUT.operator,
                flexShrink: 0,
              }}
            >
              {index === 0 ? "" : "加"}
            </span>
            <span
              style={{
                ...text(tokens.type.list, tokens.type.listWeight, tokens.color.mist, 1),
                flex: 1,
              }}
            >
              {term.label}
            </span>
            <span
              style={{
                ...text(tokens.type.list, tokens.type.listWeight, tokens.color.glint, 1),
                minWidth: `${termSlots(term.value)}ch`,
                textAlign: "right",
                flexShrink: 0,
              }}
            >
              {shown ?? ""}
            </span>
          </div>
        );
      })}
      <div style={{height: FORMULA_LAYOUT.ruleGap}} />
      <div
        style={{
          height: tokens.hairline,
          backgroundColor: tokens.color.line,
        }}
      />
      <div style={{height: FORMULA_LAYOUT.ruleGap}} />
      <div
        style={{
          height: FORMULA_LAYOUT.row,
          display: "flex",
          alignItems: "center",
        }}
      >
        <span
          style={{
            width: FORMULA_LAYOUT.operator,
            flexShrink: 0,
          }}
        />
        <span
          style={{
            ...text(tokens.type.list, tokens.type.listWeight, tokens.color.mist, 1),
            flex: 1,
          }}
        >
          {result}
        </span>
        <span
          style={{
            ...text(tokens.type.list, tokens.type.listWeight, tokens.color.glint, 1),
            minWidth: `${totalSlots}ch`,
            textAlign: "right",
            flexShrink: 0,
          }}
        >
          {total ?? ""}
        </span>
      </div>
      <p
        style={{
          ...text(tokens.type.gloss, tokens.type.glossWeight, tokens.color.mist, 1.4),
          marginTop: FORMULA_LAYOUT.sourceGap,
        }}
      >
        {source}
      </p>
    </div>
  );
};
