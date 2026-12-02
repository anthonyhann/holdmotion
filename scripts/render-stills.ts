import {createHash} from "node:crypto";
import {mkdirSync, readFileSync, writeFileSync} from "node:fs";
import path from "node:path";
import {bundle} from "@remotion/bundler";
import {openBrowser, renderStill, selectComposition} from "@remotion/renderer";
import {jobs} from "./manifest.ts";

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

const chromiumOptions = {gl: "angle" as const};

const main = async () => {
  mkdirSync(outDir, {recursive: true});
  const serveUrl = await bundle({
    entryPoint: path.resolve("src/index.ts"),
  });
  const browser = await openBrowser("chrome", {chromiumOptions});
  const hashes: Record<string, string> = {};
  try {
    for (const job of jobs) {
      const composition = await selectComposition({
        serveUrl,
        id: job.id,
        puppeteerInstance: browser,
        chromiumOptions,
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
      });
      const size = pngSize(output);
      if (size.width !== composition.width || size.height !== composition.height) {
        throw new Error(
          `${job.name} is ${size.width}x${size.height}, expected ${composition.width}x${composition.height}`,
        );
      }
      hashes[job.name] = sha256(output);
      console.log(`${job.name} ${hashes[job.name]}`);
    }
  } finally {
    await browser.close({silent: true});
  }
  if (hashPath) {
    const ordered = Object.fromEntries(
      Object.keys(hashes)
        .sort()
        .map((key) => [key, hashes[key]]),
    );
    writeFileSync(hashPath, `${JSON.stringify(ordered, null, 2)}\n`);
    console.log(`wrote ${hashPath}`);
  }
};

main().catch((error: unknown) => {
  console.error(error);
  process.exit(1);
});
