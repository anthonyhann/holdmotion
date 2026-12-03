import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
import path from "node:path";
import {test} from "node:test";
import {iconStaggerDefaults} from "../content/defaults.ts";
import {cardTemplateIdSchema, iconStaggerSchema} from "../content/schemas.ts";
import {ICON_STAGGER_FRAMES} from "../content/timing.ts";
import {enterAt, settledAt} from "./stagger.ts";
import {
  ICON_COUNT,
  ICON_MOTION,
  ICON_POP,
  assertIconCopy,
  assertIconItems,
  iconEnterAt,
  iconGroupSettledAt,
  iconScale,
  iconSettledAt,
} from "./icons.ts";

const root = process.cwd();
const groupSettled = iconGroupSettledAt();

test("pop-settle uses the stagger beat, then holds", () => {
  assert.equal(ICON_MOTION, "pop-settle");
  assert.equal(ICON_COUNT, 3);
  assert.equal(iconEnterAt(0), enterAt(0));
  assert.equal(iconEnterAt(1), 48);
  assert.equal(iconEnterAt(2), 78);
  assert.equal(iconSettledAt(0), settledAt(0));
  assert.equal(iconSettledAt(0), 30);
  assert.equal(iconSettledAt(1), 60);
  assert.equal(groupSettled, 90);
  assert.equal(ICON_STAGGER_FRAMES - groupSettled > 45, true);
  assert.equal(iconScale(0, 0), ICON_POP.from);
  assert.equal(iconScale(iconEnterAt(0), 0), ICON_POP.from);
  assert.equal(iconScale(24, 0), 0.875);
  assert.equal(iconScale(iconSettledAt(0), 0), ICON_POP.to);
  assert.equal(iconScale(iconSettledAt(0) + 1, 0), ICON_POP.to);
  assert.equal(iconScale(150, 0), ICON_POP.to);
  assert.equal(iconScale(ICON_STAGGER_FRAMES - 1, 2), ICON_POP.to);
});

test("one mark is home before the next one starts", () => {
  for (const index of [0, 1, 2]) {
    assert.equal(iconScale(iconEnterAt(index) - 1, index), 0);
    assert.equal(iconScale(iconEnterAt(index), index), 0);
    assert.ok(iconScale(iconEnterAt(index) + 1, index) > 0);
    assert.ok(iconScale(iconEnterAt(index) + 1, index) < 1);
    assert.equal(iconScale(iconSettledAt(index), index), 1);
    assert.equal(iconScale(iconSettledAt(index) + 40, index), 1);
  }
  assert.equal(iconScale(30, 1), 0);
  assert.equal(iconScale(30, 2), 0);
  assert.equal(iconScale(60, 0), 1);
  assert.equal(iconScale(60, 1), 1);
  assert.equal(iconScale(60, 2), 0);
  assert.equal(iconScale(90, 0), 1);
  assert.equal(iconScale(90, 1), 1);
  assert.equal(iconScale(90, 2), 1);
  assert.equal(iconScale(150, 2), iconScale(90, 2));
});

test("each pop is monotonic and stays inside 0 and 1", () => {
  for (const index of [0, 1, 2]) {
    let previous = iconScale(iconEnterAt(index), index);
    for (let frame = iconEnterAt(index) + 1; frame <= iconSettledAt(index); frame += 1) {
      const scale = iconScale(frame, index);
      assert.ok(scale >= previous, `index ${index} frame ${frame}`);
      assert.ok(scale >= ICON_POP.from && scale <= ICON_POP.to);
      previous = scale;
    }
  }
});

test("a later start still holds empty, then home", () => {
  const start = 18;
  assert.equal(iconScale(0, 0, start), 0);
  assert.equal(iconEnterAt(0, start), 36);
  assert.equal(iconScale(iconEnterAt(0, start), 0, start), 0);
  assert.equal(iconScale(iconSettledAt(0, start), 0, start), 1);
  assert.notEqual(iconScale(iconEnterAt(0, start) + 6, 0, start), 0);
  assert.equal(iconGroupSettledAt(start), 108);
});

test("bad icon inputs are rejected", () => {
  assert.throws(() => iconScale(-1, 0), /frame/);
  assert.throws(() => iconScale(1.5, 0), /frame/);
  assert.throws(() => iconScale(0, -1), /icon index/);
  assert.throws(() => iconScale(0, 1.2), /icon index/);
  assert.throws(() => iconScale(0, 0, -1), /startFrame/);
  assert.throws(() => iconScale(0, 3), /icon index/);
  assert.throws(() => assertIconCopy("增长 8", "label"), /digit/);
  assert.throws(() => assertIconCopy("完成率%", "label"), /digit/);
  assert.throws(() => assertIconCopy("", "label"), /empty/);
  assert.throws(() => assertIconItems([]), /three marks/);
  assert.throws(
    () => assertIconItems([{label: "留白"}, {label: "节拍"}, {label: "停住"}, {label: "再加"}]),
    /three marks/,
  );
  assert.throws(
    () => assertIconItems([{label: "留白"}, {label: "节拍"}, {label: "很长的名字"}]),
    /four characters/,
  );
  assert.doesNotThrow(() =>
    assertIconItems([{label: "留白"}, {label: "节拍"}, {label: "停住"}]),
  );
});

test("the shipped plate is three words, and a logo wall fails", () => {
  assert.equal(iconStaggerSchema.safeParse(iconStaggerDefaults).success, true);
  assert.equal(iconStaggerDefaults.items.length, 3);
  assert.equal(iconStaggerDefaults.title.includes(iconStaggerDefaults.emphasis), true);
  assert.equal(
    iconStaggerSchema.safeParse({...iconStaggerDefaults, index: "01"}).success,
    false,
  );
  assert.equal(
    iconStaggerSchema.safeParse({...iconStaggerDefaults, logo: "mark"}).success,
    false,
  );
  assert.equal(
    iconStaggerSchema.safeParse({...iconStaggerDefaults, light: true}).success,
    false,
  );
  assert.equal(
    iconStaggerSchema.safeParse({...iconStaggerDefaults, gloss: "弹出 3"}).success,
    false,
  );
  assert.equal(
    iconStaggerSchema.safeParse({
      ...iconStaggerDefaults,
      items: [...iconStaggerDefaults.items, {label: "再加"}],
    }).success,
    false,
  );
  assert.equal(cardTemplateIdSchema.safeParse("IconStagger").success, false);
});

test("IconStagger is not a hard-cut card and is not wired into earlier pictures", () => {
  const untouched = [
    "src/components/TypeLockup.tsx",
    "src/components/TypewriterLine.tsx",
    "src/components/MaskReveal.tsx",
    "src/components/StaggerList.tsx",
    "src/components/MotionPresets.tsx",
    "src/components/AmbientLoop.tsx",
    "src/components/CountUp.tsx",
    "src/components/PlanarCamera.tsx",
    "src/templates/data-compare/DataCompare.tsx",
    "src/templates/diagram-explain/DiagramExplain.tsx",
    "src/templates/promo-sequence/PromoSequence.tsx",
    "src/templates/intro-open/IntroOpen.tsx",
    "src/templates/ui-feature-walk/UiFeatureWalk.tsx",
    "src/templates/space-onelongtake/keys.ts",
    "src/templates/space-onelongtake/SpaceOnelongtake.tsx",
  ];
  for (const file of untouched) {
    const source = readFileSync(path.join(root, file), "utf8");
    assert.equal(source.includes("IconStagger"), false, file);
    assert.equal(source.includes("iconScale"), false, file);
    assert.equal(source.includes("pop-settle"), false, file);
  }
  const component = readFileSync(
    path.join(root, "src/components/IconStagger.tsx"),
    "utf8",
  );
  assert.equal(component.includes("useCurrentFrame"), true);
  assert.equal(component.includes("useFrame("), false);
  assert.equal(component.includes("@react-three"), false);
  assert.equal(component.includes("from \"three\""), false);
  assert.equal(component.includes("Math.random"), false);
  assert.equal(component.includes("tokens.color.hold"), false);
  assert.equal(component.includes("opacity"), false);
  assert.equal(component.includes("translateX"), false);
  assert.equal(component.includes("translateY"), false);
  assert.equal(component.includes("borderRadius"), false);
  assert.equal(component.includes("<img"), false);
  assert.equal(component.includes("scale("), true);
  const preview = readFileSync(
    path.join(root, "src/previews/IconStaggerPreview.tsx"),
    "utf8",
  );
  assert.equal(preview.includes("TypeLockup"), true);
  assert.equal(preview.includes("motion={false}"), true);
  assert.equal(preview.includes("IconStagger"), true);
  assert.equal(preview.includes("useFrame("), false);
  assert.equal(preview.includes("opacity"), false);
  assert.equal(preview.includes("translateY"), false);
  const motion = readFileSync(path.join(root, "src/motion/icons.ts"), "utf8");
  assert.equal(motion.includes("Math.random"), false);
  assert.equal(motion.includes("useFrame("), false);
  assert.equal(motion.includes("from \"./stagger.ts\""), true);
  assert.equal(motion.includes("enterAt"), true);
});
