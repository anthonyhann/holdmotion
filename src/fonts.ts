import {useEffect} from "react";
import {cancelRender, continueRender, delayRender} from "remotion";

const SAMPLE = "一句锁死安全区";

export const useHoldFont = () => {
  useEffect(() => {
    const handle = delayRender("Noto Sans SC Variable");
    document.fonts.ready
      .then(() =>
        document.fonts.load("560 140px 'Noto Sans SC Variable'", SAMPLE),
      )
      .then((faces) => {
        const ready = faces.some((face) =>
          face.family.replace(/["']/g, "").includes("Noto Sans SC"),
        );
        if (!ready) {
          throw new Error(
            "Noto Sans SC Variable did not load. Refusing a fallback face.",
          );
        }
        continueRender(handle);
      })
      .catch((error: unknown) => {
        cancelRender(error);
      });
  }, []);
};
