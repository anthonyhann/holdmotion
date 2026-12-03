import {DeviceFrame} from "../components/DeviceFrame";
import {SafeFrame} from "../components/SafeFrame";
import type {DeviceFrameContent} from "../content/schemas";
import {UiFeatureWalk} from "../templates/ui-feature-walk/UiFeatureWalk";

/**
 * Proof composition for one device bezel.
 * The bezel stays still. The only motion is the existing overlay walk inside the screen.
 * This is not a new walk scene, and it is not a product shot.
 */
export const DeviceFramePreview = ({
  eyebrow,
  index,
  title,
  emphasis,
  gloss,
  points,
}: DeviceFrameContent) => {
  return (
    <SafeFrame>
      <DeviceFrame>
        <UiFeatureWalk
          bare
          eyebrow={eyebrow}
          index={index}
          title={title}
          emphasis={emphasis}
          gloss={gloss}
          walk="overlay"
          points={points}
        />
      </DeviceFrame>
    </SafeFrame>
  );
};
