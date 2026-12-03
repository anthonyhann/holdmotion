import {createHash} from "node:crypto";
import {readFileSync} from "node:fs";
import path from "node:path";
import {spawnSync} from "node:child_process";
import {pixelJobs, pixelLimits, pixelRelations, relations} from "./manifest.ts";
import {decodePng, meanAbsRgb} from "./png.ts";

const root = process.cwd();
const expectedPath = path.join(root, "docs/gates/hashes.json");
const referenceDir = path.join(root, "docs/gates/frames");
const outDir = path.join(root, "out/accept");

const unit = spawnSync(
  process.execPath,
  [
    "--experimental-strip-types",
    "--test",
    "src/motion/blackOpen.test.ts",
    "src/motion/continuity.test.ts",
    "src/motion/stagger.test.ts",
    "src/motion/typewriter.test.ts",
    "src/motion/mask.test.ts",
    "src/motion/presets.test.ts",
    "src/motion/ambient.test.ts",
    "src/motion/count.test.ts",
    "src/motion/planar.test.ts",
    "src/motion/icons.test.ts",
    "src/templates/space-onelongtake/keys.test.ts",
    "src/templates/ui-feature-walk/walk.test.ts",
    "src/templates/diagram-explain/diagram.test.ts",
    "src/templates/page-scroll/scroll.test.ts",
    "src/templates/scroll-camera/camera.test.ts",
    "src/motion/device.test.ts",
    "src/motion/ring.test.ts",
    "src/motion/formula.test.ts",
  ],
  {cwd: root, stdio: "inherit"},
);
if (unit.status !== 0) {
  process.exit(unit.status ?? 1);
}

const validate = spawnSync(
  process.execPath,
  ["--experimental-strip-types", "scripts/validate-examples.ts"],
  {cwd: root, stdio: "inherit"},
);
if (validate.status !== 0) {
  process.exit(validate.status ?? 1);
}

const render = spawnSync(
  process.execPath,
  ["--experimental-strip-types", "scripts/render-stills.ts", outDir],
  {cwd: root, stdio: "inherit"},
);
if (render.status !== 0) {
  process.exit(render.status ?? 1);
}

const expected = JSON.parse(readFileSync(expectedPath, "utf8")) as Record<
  string,
  string
>;

const sha256 = (file: string) =>
  createHash("sha256").update(readFileSync(file)).digest("hex");

const hashes: Record<string, string> = {};
for (const name of Object.keys(expected)) {
  const file = path.join(outDir, `${name}.png`);
  hashes[name] = sha256(file);
  if (hashes[name] !== expected[name]) {
    throw new Error(
      `${name} hash changed.\n expected ${expected[name]}\n actual   ${hashes[name]}`,
    );
  }
}

for (const [left, right, relation] of relations) {
  if (!(left in hashes) || !(right in hashes)) {
    throw new Error(`missing still for ${left} or ${right}`);
  }
  const same = hashes[left] === hashes[right];
  if (relation === "same" && !same) {
    throw new Error(`${left} and ${right} should match (${relation})`);
  }
  if (relation === "different" && same) {
    throw new Error(`${left} and ${right} should differ (${relation})`);
  }
}

const loadPng = (dir: string, name: string) =>
  decodePng(readFileSync(path.join(dir, `${name}.png`)));

for (const job of pixelJobs) {
  const diff = meanAbsRgb(loadPng(outDir, job.name), loadPng(referenceDir, job.name));
  console.log(`${job.name} rgb mae ${diff.toFixed(4)}`);
  if (diff > pixelLimits.referenceMax) {
    throw new Error(
      `${job.name} rgb mae ${diff.toFixed(4)} exceeds referenceMax ${pixelLimits.referenceMax}`,
    );
  }
}

for (const [left, right, relation] of pixelRelations) {
  const diff = meanAbsRgb(loadPng(outDir, left), loadPng(outDir, right));
  console.log(`${left} vs ${right} ${relation} rgb mae ${diff.toFixed(4)}`);
  if (relation === "same" && diff > pixelLimits.sameMax) {
    throw new Error(
      `${left} and ${right} rgb mae ${diff.toFixed(4)} exceeds sameMax ${pixelLimits.sameMax}`,
    );
  }
  if (relation === "continuous" && diff > pixelLimits.continuousMax) {
    throw new Error(
      `${left} and ${right} rgb mae ${diff.toFixed(4)} exceeds continuousMax ${pixelLimits.continuousMax}`,
    );
  }
  if (relation === "moved" && diff < pixelLimits.movedMin) {
    throw new Error(
      `${left} and ${right} rgb mae ${diff.toFixed(4)} is below movedMin ${pixelLimits.movedMin}`,
    );
  }
}

console.log("accept passed");
