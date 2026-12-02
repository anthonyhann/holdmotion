import {inflateSync} from "node:zlib";

export type RgbaImage = {
  width: number;
  height: number;
  data: Uint8Array;
};

const PNG_SIGNATURE = "89504e470d0a1a0a";

const paeth = (left: number, up: number, upLeft: number) => {
  const estimate = left + up - upLeft;
  const leftDistance = Math.abs(estimate - left);
  const upDistance = Math.abs(estimate - up);
  const upLeftDistance = Math.abs(estimate - upLeft);
  if (leftDistance <= upDistance && leftDistance <= upLeftDistance) {
    return left;
  }
  if (upDistance <= upLeftDistance) {
    return up;
  }
  return upLeft;
};

/** Decode an 8-bit RGB or RGBA PNG. No interlacing. */
export const decodePng = (buf: Buffer): RgbaImage => {
  if (buf.subarray(0, 8).toString("hex") !== PNG_SIGNATURE) {
    throw new Error("not a PNG");
  }
  let offset = 8;
  let width = 0;
  let height = 0;
  let colorType = 0;
  const idat: Buffer[] = [];
  while (offset < buf.length) {
    const length = buf.readUInt32BE(offset);
    const type = buf.subarray(offset + 4, offset + 8).toString("ascii");
    const data = buf.subarray(offset + 8, offset + 8 + length);
    offset += 12 + length;
    if (type === "IHDR") {
      width = data.readUInt32BE(0);
      height = data.readUInt32BE(4);
      const bitDepth = data[8];
      colorType = data[9];
      const interlace = data[12];
      if (bitDepth !== 8 || (colorType !== 2 && colorType !== 6) || interlace !== 0) {
        throw new Error(
          `unsupported PNG bitDepth=${bitDepth} colorType=${colorType} interlace=${interlace}`,
        );
      }
    } else if (type === "IDAT") {
      idat.push(data);
    } else if (type === "IEND") {
      break;
    }
  }
  if (width === 0 || height === 0) {
    throw new Error("PNG missing IHDR");
  }
  const channels = colorType === 6 ? 4 : 3;
  const inflated = inflateSync(Buffer.concat(idat));
  const stride = width * channels;
  const data = new Uint8Array(width * height * 4);
  let source = 0;
  let previous = new Uint8Array(stride);
  for (let y = 0; y < height; y += 1) {
    const filter = inflated[source];
    source += 1;
    const scan = new Uint8Array(stride);
    for (let x = 0; x < stride; x += 1) {
      const raw = inflated[source + x];
      const left = x >= channels ? scan[x - channels] : 0;
      const up = previous[x];
      const upLeft = x >= channels ? previous[x - channels] : 0;
      let value = raw;
      if (filter === 1) {
        value = raw + left;
      } else if (filter === 2) {
        value = raw + up;
      } else if (filter === 3) {
        value = raw + Math.floor((left + up) / 2);
      } else if (filter === 4) {
        value = raw + paeth(left, up, upLeft);
      } else if (filter !== 0) {
        throw new Error(`unsupported PNG filter ${filter}`);
      }
      scan[x] = value & 255;
    }
    source += stride;
    for (let x = 0; x < width; x += 1) {
      const out = (y * width + x) * 4;
      const pixel = x * channels;
      data[out] = scan[pixel];
      data[out + 1] = scan[pixel + 1];
      data[out + 2] = scan[pixel + 2];
      data[out + 3] = channels === 4 ? scan[pixel + 3] : 255;
    }
    previous = scan;
  }
  return {width, height, data};
};

/** Mean absolute difference per RGB channel, 0–255. Alpha is ignored. */
export const meanAbsRgb = (left: RgbaImage, right: RgbaImage) => {
  if (left.width !== right.width || left.height !== right.height) {
    throw new Error(
      `png size ${left.width}x${left.height} vs ${right.width}x${right.height}`,
    );
  }
  let sum = 0;
  const pixels = left.width * left.height;
  for (let pixel = 0; pixel < pixels; pixel += 1) {
    const index = pixel * 4;
    sum += Math.abs(left.data[index] - right.data[index]);
    sum += Math.abs(left.data[index + 1] - right.data[index + 1]);
    sum += Math.abs(left.data[index + 2] - right.data[index + 2]);
  }
  return sum / (pixels * 3);
};
