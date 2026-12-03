import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
import path from "node:path";
import {test} from "node:test";
import {deviceFrameDefaults, uiFeatureWalkDefaults} from "../content/defaults.ts";
import {cardTemplateIdSchema, deviceFrameSchema} from "../content/schemas.ts";
import {DEVICE_FRAME_FRAMES} from "../content/timing.ts";
import {settledAt} from "./stagger.ts";
import {sheetOpen, sheetSlot} from "../templates/ui-feature-walk/walk.ts";
import {DEVICE_BEZEL, DEVICE_RADIUS, SCREEN_PAD, deviceOffset} from "./device.ts";

const root = process.cwd();

test("the bezel is square, even, and does not travel", () => {
  assert.equal(DEVICE_RADIUS, 0);
  assert.ok(DEVICE_BEZEL > 0);
  assert.ok(SCREEN_PAD > 0);
  for (const frame of [0, 18, 24, 30, 48, 60, 78, 90, 150, DEVICE_FRAME_FRAMES - 1]) {
    assert.equal(deviceOffset(frame), 0);
  }
  assert.throws(() => deviceOffset(-1), /frame/);
  assert.throws(() => deviceOffset(1.5), /frame/);
});

test("the screen keeps the overlay walk clock and then holds", () => {
  assert.equal(settledAt(0), 30);
  assert.equal(settledAt(2), 90);
  assert.equal(DEVICE_FRAME_FRAMES - settledAt(2) > 45, true);
  assert.equal(sheetOpen(0, 3), 0);
  assert.ok(sheetOpen(24, 3) > 0);
  assert.ok(sheetOpen(24, 3) < sheetSlot(3));
  assert.equal(sheetOpen(30, 3), sheetSlot(3));
  assert.equal(sheetOpen(90, 3), sheetOpen(150, 3));
  assert.equal(deviceFrameDefaults.points.length, 3);
  assert.deepEqual(deviceFrameDefaults.points, uiFeatureWalkDefaults.points);
  assert.equal(deviceFrameDefaults.title, uiFeatureWalkDefaults.title);
  assert.equal(deviceFrameDefaults.emphasis, uiFeatureWalkDefaults.emphasis);
});

test("one bezel only: phone, laptop, radius, and a second walk fail", () => {
  assert.equal(deviceFrameSchema.safeParse(deviceFrameDefaults).success, true);
  assert.equal(cardTemplateIdSchema.safeParse("DeviceFrame").success, false);
  assert.equal(
    deviceFrameSchema.safeParse({...deviceFrameDefaults, kind: "phone"}).success,
    false,
  );
  assert.equal(
    deviceFrameSchema.safeParse({...deviceFrameDefaults, kind: "laptop"}).success,
    false,
  );
  assert.equal(
    deviceFrameSchema.safeParse({...deviceFrameDefaults, perspective: true}).success,
    false,
  );
  assert.equal(
    deviceFrameSchema.safeParse({...deviceFrameDefaults, radius: 24}).success,
    false,
  );
  assert.equal(
    deviceFrameSchema.safeParse({...deviceFrameDefaults, walk: "segment"}).success,
    false,
  );
  assert.equal(
    deviceFrameSchema.safeParse({...deviceFrameDefaults, gloss: "空位 3"}).success,
    false,
  );
  assert.equal(
    deviceFrameSchema.safeParse({
      ...deviceFrameDefaults,
      points: [...deviceFrameDefaults.points, "再加一句"],
    }).success,
    false,
  );
});

test("DeviceFrame is a still outline around the existing walk", () => {
  const component = readFileSync(path.join(root, "src/components/DeviceFrame.tsx"), "utf8");
  assert.equal(component.includes("useCurrentFrame"), false);
  assert.equal(component.includes("useFrame("), false);
  assert.equal(component.includes("@react-three"), false);
  assert.equal(component.includes("from \"three\""), false);
  assert.equal(component.includes("perspective"), false);
  assert.equal(component.includes("rotateX"), false);
  assert.equal(component.includes("rotateY"), false);
  assert.equal(component.includes("boxShadow"), false);
  assert.equal(component.includes("linear-gradient"), false);
  assert.equal(component.includes("Math.random"), false);
  assert.equal(component.includes("opacity"), false);
  assert.equal(component.includes("DEVICE_RADIUS"), true);
  const preview = readFileSync(
    path.join(root, "src/previews/DeviceFramePreview.tsx"),
    "utf8",
  );
  assert.equal(preview.includes("UiFeatureWalk"), true);
  assert.equal(preview.includes("walk=\"overlay\""), true);
  assert.equal(preview.includes("walk=\"segment\""), false);
  assert.equal(preview.includes("walk=\"steps\""), false);
  assert.equal(preview.includes("bare"), true);
  assert.equal(preview.includes("useFrame("), false);
  const walk = readFileSync(
    path.join(root, "src/templates/ui-feature-walk/UiFeatureWalk.tsx"),
    "utf8",
  );
  assert.equal(walk.includes("DeviceFrame"), false);
  for (const file of [
    "src/templates/page-scroll/PageScroll.tsx",
    "src/templates/scroll-camera/ScrollCamera.tsx",
  ]) {
    const source = readFileSync(path.join(root, file), "utf8");
    assert.equal(source.includes("DeviceFrame"), false, file);
  }
});
