import assert from "node:assert/strict";
import {readFileSync, readdirSync, statSync} from "node:fs";
import path from "node:path";
import {test} from "node:test";
import {
  anticipate,
  follow,
  hermite,
  overshoot,
  sampleShared,
  secants,
  sharedVelocity,
  tangents,
  type ScalarKey,
} from "./continuity.ts";

const root = process.cwd();

test("anticipate pulls opposite the travel", () => {
  assert.equal(anticipate(0, 10, 0.2), -2);
  assert.equal(anticipate(10, 0, 0.2), 12);
  assert.equal(anticipate(6.2, -1.35, 0), 6.2);
  assert.ok(anticipate(6.2, -1.35, 0.045) > 6.2);
  assert.throws(() => anticipate(0, 1, -0.01));
});

test("overshoot continues past the target", () => {
  assert.equal(overshoot(0, 10, 0.2), 12);
  assert.equal(overshoot(10, 0, 0.2), -2);
  assert.equal(overshoot(0, 10, 0), 10);
  assert.ok(overshoot(6.2, -1.35, 0.035) < -1.35);
  assert.throws(() => overshoot(0, 1, -0.01));
});

test("follow reads the leader from an earlier frame", () => {
  const leader = (frame: number) => frame * 2;
  assert.equal(follow(10, 4, leader), 12);
  assert.equal(follow(0, 8, leader), -16);
  assert.equal(follow(3, 0, leader), 6);
  assert.throws(() => follow(0, -1, leader));
});

test("sharedVelocity is one mean for both sides", () => {
  assert.equal(sharedVelocity(2, 4), 3);
  assert.equal(sharedVelocity(-4, 2), -1);
  assert.throws(() => sharedVelocity(Number.NaN, 1));
});

test("interior tangents use the shared velocity", () => {
  const keys: ScalarKey[] = [
    {frame: 0, value: 0},
    {frame: 10, value: 10},
    {frame: 30, value: 16},
  ];
  const speeds = secants(keys);
  const slopes = tangents(keys);
  assert.equal(slopes[0], speeds[0]);
  assert.equal(slopes[2], speeds[1]);
  assert.equal(slopes[1], sharedVelocity(speeds[0], speeds[1]));
  assert.equal(slopes[1], slopes[1]);
});

test("sampleShared hits every key and holds outside the table", () => {
  const keys: ScalarKey[] = [
    {frame: 0, value: 2},
    {frame: 10, value: 8},
    {frame: 20, value: 5},
  ];
  assert.equal(sampleShared(-4, keys), 2);
  assert.equal(sampleShared(0, keys), 2);
  assert.equal(sampleShared(10, keys), 8);
  assert.equal(sampleShared(20, keys), 5);
  assert.equal(sampleShared(40, keys), 5);
});

test("the join is C1: both sides arrive with the shared velocity", () => {
  const keys: ScalarKey[] = [
    {frame: 0, value: 0},
    {frame: 10, value: 8},
    {frame: 26, value: 11},
  ];
  const join = 10;
  const shared = tangents(keys)[1];
  const epsilon = 1e-4;
  const left =
    (sampleShared(join, keys) - sampleShared(join - epsilon, keys)) / epsilon;
  const right =
    (sampleShared(join + epsilon, keys) - sampleShared(join, keys)) / epsilon;
  assert.ok(Math.abs(left - shared) < 1e-3, `left ${left} shared ${shared}`);
  assert.ok(Math.abs(right - shared) < 1e-3, `right ${right} shared ${shared}`);
  assert.ok(Math.abs(left - right) < 1e-3);
});

test("hermite endpoints ignore the tangents", () => {
  assert.equal(hermite(0, 3, 9, 4, -2), 3);
  assert.equal(hermite(1, 3, 9, 4, -2), 9);
});

const walk = (dir: string): string[] => {
  const found: string[] = [];
  for (const entry of readdirSync(dir)) {
    const full = path.join(dir, entry);
    if (statSync(full).isDirectory()) {
      found.push(...walk(full));
    } else if (/\.(ts|tsx)$/.test(entry) && !entry.endsWith(".test.ts")) {
      found.push(full);
    }
  }
  return found;
};

test("library source does not drive motion with the fiber frame hook or drei controls", () => {
  const banned = [
    "useFrame",
    "OrbitControls",
    "CameraControls",
    "MotionPathControls",
  ];
  for (const file of walk(path.join(root, "src"))) {
    const source = readFileSync(file, "utf8");
    for (const phrase of banned) {
      assert.equal(
        source.includes(phrase),
        false,
        `${path.relative(root, file)} contains ${phrase}`,
      );
    }
  }
});
