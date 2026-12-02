import {createHash} from "node:crypto";
import {existsSync, mkdirSync, readFileSync} from "node:fs";
import path from "node:path";
import {bundle} from "@remotion/bundler";
import {openBrowser, renderStill, selectComposition} from "@remotion/renderer";
import {jobs, pixelJobs} from "./manifest.ts";

const outDir = path.resolve(process.argv[2] ?? "docs/gates/frames");
const hashPath = process.argv[3] ? path.resolve(process.argv[3]) : null;

const pngSize = (file: string) => {
  const buf = readFileSync(file);
  if (buf.subarray(0, 8).toString("hex") !== "89504e470d0a1a0a") {
    throw new Error(`${file} is not a PNG`);
  }
  return {width: buf.readUInt32BE(16), height: buf.readUInt32BE(20)};
};

const sha256 = (file: string) =>
  createHash("sha256").update(readFileSync(file)).digest("hex");

const chromiumOptions = {
  gl: "angle" as const,
  // Chrome Headless Shell 158 leaves WebGL disabled on a GPU-less Linux
  // runner unless this flag is set. gl stays "angle"; this is not swangle.
  flags: {"enable-unsafe-swiftshader": true},
};

const main = async () => {
  mkdirSync(outDir, {recursive: true});
  const serveUrl = await bundle({
    entryPoint: path.resolve("src/index.ts"),
  });
  const browser = await openBrowser("chrome", {chromiumOptions});
  const hashNames = new Set(jobs.map((job) => job.name));
  const hashes: Record<string, string> = {};
  try {
    for (const job of [...jobs, ...pixelJobs]) {
      const inputProps = job.propsFile
        ? (JSON.parse(readFileSync(path.resolve(job.propsFile), "utf8")) as Record<
            string,
            unknown
          >)
        : undefined;
      const composition = await selectComposition({
        serveUrl,
        id: job.id,
        puppeteerInstance: browser,
        chromiumOptions,
        ...(inputProps ? {inputProps} : {}),
      });
      const output = path.join(outDir, `${job.name}.png`);
      await renderStill({
        composition,
        serveUrl,
        frame: job.frame,
        output,
        imageFormat: "png",
        puppeteerInstance: browser,
        chromiumOptions,
        ...(inputProps ? {inputProps} : {}),
      });
      const size = pngSize(output);
      if (size.width !== composition.width || size.height !== composition.height) {
        throw new Error(
          `${job.name} is ${size.width}x${size.height}, expected ${composition.width}x${composition.height}`,
        );
      }
      if (hashNames.has(job.name)) {
        hashes[job.name] = sha256(output);
        console.log(`${job.name} ${hashes[job.name]}`);
      } else {
        console.log(`${job.name} pixel frame`);
      }
    }
  } finally {
    await browser.close({silent: true});
  }
  if (hashPath) {
    if (!existsSync(hashPath)) {
      throw new Error(`missing ${hashPath}`);
    }
    const previous = JSON.parse(readFileSync(hashPath, "utf8")) as Record<
      string,
      string
    >;
    for (const [key, value] of Object.entries(previous)) {
      if (hashes[key] !== value) {
        throw new Error(
          `${key} hash changed.\n expected ${value}\n actual   ${hashes[key] ?? "missing"}`,
        );
      }
    }
    const extras = Object.keys(hashes).filter((key) => !(key in previous));
    if (extras.length > 0) {
      throw new Error(`refusing to add hash keys: ${extras.join(", ")}`);
    }
    console.log(`hashes unchanged ${hashPath}`);
  }
};

main().catch((error: unknown) => {
  console.error(error);
  process.exit(1);
});
