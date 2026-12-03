import {FormulaStack} from "../components/FormulaStack";
import {SafeFrame} from "../components/SafeFrame";
import {TypeLockup} from "../components/TypeLockup";
import type {FormulaStackContent} from "../content/schemas";
import {tokens} from "../tokens";

/**
 * Proof composition for one sourced addition.
 * The title stays still. The terms and their total are the only motion.
 * This is not a scene template, and it is not a count, a ring, or a calendar.
 */
export const FormulaStackPreview = ({
  eyebrow,
  title,
  emphasis,
  gloss,
  source,
  terms,
  result,
}: FormulaStackContent) => {
  return (
    <SafeFrame>
      <div style={{height: "100%", display: "flex", flexDirection: "column"}}>
        <TypeLockup
          eyebrow={eyebrow}
          title={title}
          emphasis={emphasis}
          gloss={gloss}
          motion={false}
        />
        <FormulaStack terms={terms} result={result} source={source} />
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
