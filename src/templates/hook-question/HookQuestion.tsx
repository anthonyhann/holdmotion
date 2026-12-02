import {SafeFrame} from "../../components/SafeFrame";
import {HookQuestionLockup} from "../../components/HookQuestionLockup";
import type {HookQuestionProps} from "../../content/schemas";

export const HookQuestion = (props: HookQuestionProps) => {
  return (
    <SafeFrame>
      <HookQuestionLockup {...props} />
    </SafeFrame>
  );
};
