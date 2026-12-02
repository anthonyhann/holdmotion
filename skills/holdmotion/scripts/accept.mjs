import {existsSync} from "node:fs";
import path from "node:path";
import {spawnSync} from "node:child_process";
import {fileURLToPath} from "node:url";

const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(here, "../../..");

if (!existsSync(path.join(root, "src/index.ts"))) {
  console.error(
    "旁边没有 holdmotion 工程。验收要在仓库根目录运行 npm run accept。",
  );
  process.exit(1);
}

const result = spawnSync("npm", ["run", "accept"], {cwd: root, stdio: "inherit"});
process.exit(result.status ?? 1);
