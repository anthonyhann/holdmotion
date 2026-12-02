import type {HookQuestionProps} from "../content/schemas";
import {TypeLockup} from "./TypeLockup";

/** One question, same stack as the title lock. The mark is part of the title. */
export const HookQuestionLockup = (props: HookQuestionProps) => {
  return <TypeLockup {...props} />;
};
