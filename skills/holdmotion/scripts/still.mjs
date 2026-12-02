import {existsSync} from "node:fs";
import path from "node:path";
import {spawnSync} from "node:child_process";
import {fileURLToPath} from "node:url";

const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(here, "../../..");
const entry = path.join(root, "src/index.ts");

if (!existsSync(path.join(root, "package.json")) || !existsSync(entry)) {
  console.error(
    "旁边没有 holdmotion 工程。把技能放回仓库再运行 npm run still。只上传说明文件不能渲染。",
  );
  process.exit(1);
}

const result = spawnSync("npm", ["run", "still"], {cwd: root, stdio: "inherit"});
process.exit(result.status ?? 1);
