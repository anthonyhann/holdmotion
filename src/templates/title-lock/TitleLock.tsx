import {SafeFrame} from "../../components/SafeFrame";
import {TypeLockup} from "../../components/TypeLockup";
import type {TitleLockProps} from "../../content/schemas";

export const TitleLock = (props: TitleLockProps) => {
  return (
    <SafeFrame>
      <TypeLockup {...props} />
    </SafeFrame>
  );
};
