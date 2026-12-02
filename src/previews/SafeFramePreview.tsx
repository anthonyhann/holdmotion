import {TypeLockup} from "../components/TypeLockup";
import {SafeFrame} from "../components/SafeFrame";

/** Static proof of the safe grid. Motion belongs to the lockup scenes. */
export const SafeFramePreview = () => {
  return (
    <SafeFrame showGuides>
      <TypeLockup
        motion={false}
        eyebrow="SAFE AREA"
        index="01"
        title="先锁边界"
        emphasis="边界"
        gloss="主信息停在框内"
      />
    </SafeFrame>
  );
};
