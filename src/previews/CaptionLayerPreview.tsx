import {CaptionLayer} from "../components/CaptionLayer";
import {SafeFrame} from "../components/SafeFrame";
import {TypeLockup} from "../components/TypeLockup";
import type {CaptionLayerProps} from "../content/schemas";

/** Static proof that the line sits in the band under the editorial stack. */
export const CaptionLayerPreview = ({text: line}: CaptionLayerProps) => {
  return (
    <>
      <SafeFrame>
        <TypeLockup
          motion={false}
          eyebrow="CAPTION"
          index="02"
          title="字幕在下"
          emphasis="在下"
          gloss="主信息停在框内"
        />
      </SafeFrame>
      <CaptionLayer text={line} />
    </>
  );
};
