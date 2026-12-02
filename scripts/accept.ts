import {createHash} from "node:crypto";
import {readFileSync} from "node:fs";
import path from "node:path";
import {spawnSync} from "node:child_process";
import {relations} from "./manifest.ts";

const root = process.cwd();
const expectedPath = path.join(root, "docs/gates/hashes.json");
const outDir = path.join(root, "out/accept");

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

console.log("accept passed");
