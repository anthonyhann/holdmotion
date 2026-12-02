import {readFileSync, readdirSync, statSync} from "node:fs";
import path from "node:path";
import {
  chapterBumperDefaults,
  emptyTimeline,
  landscapeLessonDefaults,
  titleLockDefaults,
  typeLockupDefaults,
} from "../src/content/defaults.ts";
import {
  landscapeLessonSchema,
  timelineSchema,
  titleLockSchema,
} from "../src/content/schemas.ts";
import {tokens} from "../src/tokens.ts";

const root = process.cwd();
const examples = path.join(root, "skills/holdmotion/assets/examples");

const readJson = (file: string) =>
  JSON.parse(readFileSync(file, "utf8")) as unknown;

const assertEqual = (actual: unknown, expected: unknown, label: string) => {
  const left = JSON.stringify(actual);
  const right = JSON.stringify(expected);
  if (left !== right) {
    throw new Error(`${label} does not match the defaults in src/content/defaults.ts`);
  }
};

const assertPass = (result: {success: boolean}, label: string) => {
  if (!result.success) {
    throw new Error(`${label} should pass schema validation`);
  }
};

const assertFail = (result: {success: boolean}, label: string) => {
  if (result.success) {
    throw new Error(`${label} should fail schema validation`);
  }
};

const bannedInPicture = ["#F4F1EA", "#f4f1ea", "AI 生成", "AI generated", "AI-generated", "二维码"];

const walk = (dir: string): string[] => {
  const found: string[] = [];
  for (const entry of readdirSync(dir)) {
    const full = path.join(dir, entry);
    if (statSync(full).isDirectory()) {
      found.push(...walk(full));
    } else if (/\.(tsx|ts|json|css)$/.test(entry)) {
      found.push(full);
    }
  }
  return found;
};

assertEqual(
  readJson(path.join(examples, "type-lockup.json")),
  typeLockupDefaults,
  "type-lockup.json",
);
assertEqual(
  readJson(path.join(examples, "title-lock.json")),
  titleLockDefaults,
  "title-lock.json",
);
assertEqual(
  readJson(path.join(examples, "chapter-bumper.json")),
  chapterBumperDefaults,
  "chapter-bumper.json",
);
assertEqual(
  readJson(path.join(examples, "landscape-lesson.json")),
  landscapeLessonDefaults,
  "landscape-lesson.json",
);
assertEqual(
  readJson(path.join(examples, "oral-timeline.empty.json")),
  emptyTimeline,
  "oral-timeline.empty.json",
);

assertPass(titleLockSchema.safeParse(typeLockupDefaults), "type lockup defaults");
assertPass(titleLockSchema.safeParse(titleLockDefaults), "title lock defaults");
assertPass(
  landscapeLessonSchema.safeParse(landscapeLessonDefaults),
  "landscape lesson defaults",
);
assertPass(timelineSchema.safeParse(emptyTimeline), "empty timeline");

const fixtures = path.join(examples, "fixtures");
assertFail(
  titleLockSchema.safeParse(readJson(path.join(fixtures, "emphasis-missing.json"))),
  "emphasis-missing",
);
assertFail(
  titleLockSchema.safeParse(readJson(path.join(fixtures, "emphasis-twice.json"))),
  "emphasis-twice",
);
assertFail(
  landscapeLessonSchema.safeParse(readJson(path.join(fixtures, "too-many-points.json"))),
  "too-many-points",
);
assertFail(
  timelineSchema.safeParse(readJson(path.join(fixtures, "clip-wrong-track.json"))),
  "clip-wrong-track",
);

const paper = "#F4F1EA";
for (const value of Object.values(tokens.color)) {
  if (value.toUpperCase() === paper) {
    throw new Error(`token ${value} is the banned paper ground`);
  }
}

for (const file of [...walk(path.join(root, "src")), ...walk(examples)]) {
  const source = readFileSync(file, "utf8");
  for (const phrase of bannedInPicture) {
    if (source.includes(phrase)) {
      throw new Error(`${path.relative(root, file)} contains banned copy: ${phrase}`);
    }
  }
}

console.log("examples, schemas, and picture copy passed");
