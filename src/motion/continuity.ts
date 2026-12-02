export type ScalarKey = {
  frame: number;
  value: number;
};

const assertFinite = (value: number, label: string) => {
  if (!Number.isFinite(value)) {
    throw new Error(`${label} must be finite`);
  }
};

const assertAmount = (amount: number) => {
  assertFinite(amount, "amount");
  if (amount < 0) {
    throw new Error("amount must be >= 0");
  }
};

/**
 * Wind-up position before traveling from `from` to `to`.
 * The result sits on the opposite side of `from` from the travel.
 * amount 0 stays at `from`.
 */
export const anticipate = (from: number, to: number, amount: number) => {
  assertFinite(from, "from");
  assertFinite(to, "to");
  assertAmount(amount);
  return from - (to - from) * amount;
};

/**
 * Position past `to`, continuing the travel from `from`.
 * amount 0 lands on `to`.
 */
export const overshoot = (from: number, to: number, amount: number) => {
  assertFinite(from, "from");
  assertFinite(to, "to");
  assertAmount(amount);
  return to + (to - from) * amount;
};

/** The follower reads the leader `delay` frames earlier. */
export const follow = <T>(
  frame: number,
  delay: number,
  leaderAt: (frame: number) => T,
): T => {
  assertFinite(frame, "frame");
  assertFinite(delay, "delay");
  if (delay < 0) {
    throw new Error("follow delay must be >= 0");
  }
  return leaderAt(frame - delay);
};

/** One velocity for both sides of a join: the mean of the two secants. */
export const sharedVelocity = (incoming: number, outgoing: number) => {
  assertFinite(incoming, "incoming");
  assertFinite(outgoing, "outgoing");
  return (incoming + outgoing) / 2;
};

export const assertKeys = (keys: readonly ScalarKey[]) => {
  if (keys.length < 2) {
    throw new Error("a path needs at least two keys");
  }
  for (let index = 0; index < keys.length; index += 1) {
    assertFinite(keys[index].frame, "frame");
    assertFinite(keys[index].value, "value");
    if (index > 0 && keys[index].frame <= keys[index - 1].frame) {
      throw new Error("key frames must be strictly increasing");
    }
  }
};

/** Secant velocity, value per frame, for each span. */
export const secants = (keys: readonly ScalarKey[]) => {
  assertKeys(keys);
  const speeds: number[] = [];
  for (let index = 0; index < keys.length - 1; index += 1) {
    const span = keys[index + 1].frame - keys[index].frame;
    speeds.push((keys[index + 1].value - keys[index].value) / span);
  }
  return speeds;
};

/**
 * Tangent at each key, value per frame.
 * The first and last keys keep their single adjacent secant.
 * Every interior key uses sharedVelocity so both spans leave and arrive together.
 */
export const tangents = (keys: readonly ScalarKey[]) => {
  const speeds = secants(keys);
  return keys.map((_, index) => {
    if (index === 0) {
      return speeds[0];
    }
    if (index === keys.length - 1) {
      return speeds[speeds.length - 1];
    }
    return sharedVelocity(speeds[index - 1], speeds[index]);
  });
};

/** Cubic Hermite. Tangents are in value-per-unit-weight, not value-per-frame. */
export const hermite = (
  weight: number,
  start: number,
  end: number,
  startTangent: number,
  endTangent: number,
) => {
  const t2 = weight * weight;
  const t3 = t2 * weight;
  const h00 = 2 * t3 - 3 * t2 + 1;
  const h10 = t3 - 2 * t2 + weight;
  const h01 = -2 * t3 + 3 * t2;
  const h11 = t3 - t2;
  return h00 * start + h10 * startTangent + h01 * end + h11 * endTangent;
};

const linearWeight = (frame: number, start: number, end: number) =>
  (frame - start) / (end - start);

/**
 * Sample a key table. Interior joins share one velocity.
 * `weightAt` is the 0..1 blend inside a span. The camera path passes
 * Remotion's interpolate. The default is linear in frame, which matches
 * interpolate between two frames with clamp.
 */
export const sampleShared = (
  frame: number,
  keys: readonly ScalarKey[],
  weightAt: (frame: number, start: number, end: number) => number = linearWeight,
) => {
  assertKeys(keys);
  if (frame <= keys[0].frame) {
    return keys[0].value;
  }
  const last = keys[keys.length - 1];
  if (frame >= last.frame) {
    return last.value;
  }
  const slopes = tangents(keys);
  let span = 0;
  while (keys[span + 1].frame < frame) {
    span += 1;
  }
  const left = keys[span];
  const right = keys[span + 1];
  const dt = right.frame - left.frame;
  const weight = weightAt(frame, left.frame, right.frame);
  return hermite(
    weight,
    left.value,
    right.value,
    slopes[span] * dt,
    slopes[span + 1] * dt,
  );
};
