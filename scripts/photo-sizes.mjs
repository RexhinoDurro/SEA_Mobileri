// Reads the pixel size of every photo in public/photos and writes src/content/photo-sizes.json.
// Components use it to tell landscape from portrait photos (grid ratio, hero and page openings).
// Runs before `next dev` and `next build` (predev / prebuild); run it by hand with `npm run photos`.
// No dependencies: reads the WebP, JPEG and PNG headers directly.
import { readdirSync, readFileSync, statSync, writeFileSync } from "node:fs";
import { join, relative, sep } from "node:path";
import { fileURLToPath } from "node:url";

// fileURLToPath gives a correct path on Windows too (URL.pathname gives "/C:/..." there).
const root = fileURLToPath(new URL("..", import.meta.url));
const dir = join(root, "public", "photos");
const out = join(root, "src", "content", "photo-sizes.json");

function walk(d) {
  return readdirSync(d).flatMap((name) => {
    const p = join(d, name);
    return statSync(p).isDirectory() ? walk(p) : [p];
  });
}

function size(buf) {
  // WebP
  if (buf.toString("ascii", 0, 4) === "RIFF" && buf.toString("ascii", 8, 12) === "WEBP") {
    const kind = buf.toString("ascii", 12, 16);
    if (kind === "VP8 ") return [buf.readUInt16LE(26) & 0x3fff, buf.readUInt16LE(28) & 0x3fff];
    if (kind === "VP8L") {
      const b = buf.subarray(21, 25);
      return [1 + (((b[1] & 0x3f) << 8) | b[0]), 1 + (((b[3] & 0xf) << 10) | (b[2] << 2) | ((b[1] & 0xc0) >> 6))];
    }
    if (kind === "VP8X") return [1 + buf.readUIntLE(24, 3), 1 + buf.readUIntLE(27, 3)];
  }
  // PNG
  if (buf.readUInt32BE(0) === 0x89504e47) return [buf.readUInt32BE(16), buf.readUInt32BE(20)];
  // JPEG: walk the markers to the first frame header (SOFn).
  if (buf[0] === 0xff && buf[1] === 0xd8) {
    let i = 2;
    while (i < buf.length) {
      if (buf[i] !== 0xff) { i++; continue; }
      const m = buf[i + 1];
      const len = buf.readUInt16BE(i + 2);
      if (m >= 0xc0 && m <= 0xcf && m !== 0xc4 && m !== 0xc8 && m !== 0xcc) return [buf.readUInt16BE(i + 7), buf.readUInt16BE(i + 5)];
      i += 2 + len;
    }
  }
  return null;
}

const table = {};
for (const file of walk(dir).sort()) {
  if (!/\.(webp|jpe?g|png)$/i.test(file)) continue;
  const s = size(readFileSync(file));
  if (!s) {
    console.warn(`photo-sizes: could not read ${file}`);
    continue;
  }
  table["/" + relative(join(root, "public"), file).split(sep).join("/")] = s;
}
const lines = Object.entries(table).map(([k, v]) => `  ${JSON.stringify(k)}: [${v[0]}, ${v[1]}]`);
writeFileSync(out, `{\n${lines.join(",\n")}\n}\n`);
console.log(`photo-sizes: ${Object.keys(table).length} photos -> src/content/photo-sizes.json`);
