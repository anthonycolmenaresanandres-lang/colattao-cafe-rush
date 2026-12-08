// Colattao reference cutout gate. No dependency installs or live network calls.
import assert from "node:assert/strict";
import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const root = fileURLToPath(new URL("..", import.meta.url));
export function inspectAlpha(data, w, h, label) {
  let xMin = w, yMin = h, xMax = -1, yMax = -1, opaque = 0, cover = 0;
  const subject = new Uint8Array(w * h);
  let largest = 0;
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    const i = y * w + x, a = data[i * 4 + 3];
    if (a > 8) {
      cover++; xMin = Math.min(xMin,x); yMin = Math.min(yMin,y);
      xMax = Math.max(xMax,x); yMax = Math.max(yMax,y);
    }
    if (a >= 128) { opaque++; subject[i] = 1; }
  }
  for (let i = 0; i < subject.length; i++) {
    if (!subject[i]) continue;
    const q = [i]; subject[i] = 0;
    for (let j = 0; j < q.length; j++) {
      const u = q[j], x = u % w, y = Math.floor(u / w);
      for (const v of [x ? u-1 : -1,x+1<w ? u+1 : -1,y ? u-w : -1,y+1<h ? u+w : -1]) {
        if (v >= 0 && subject[v]) { subject[v] = 0; q.push(v); }
      }
    }
    largest = Math.max(largest,q.length);
  }
  const rectW = xMax-xMin+1, rectH = yMax-yMin+1;
  const margin = Math.min(xMin,yMin,w-1-xMax,h-1-yMax);
  const longest = Math.max(rectW,rectH) / w;
  const fill = opaque / (rectW * rectH);
  assert(opaque > .12 * w * h && cover < .79 * w * h, `${label}: invalid subject occupancy`);
  assert(margin >= 7 && longest >= .76, `${label}: clipping or undersized subject`);
  assert(fill < .90, `${label}: near-solid rectangular backing`);
  assert(largest / opaque > .94, `${label}: substantial disconnected artifacts`);
  return { aspect: rectW/rectH, margin, coverage: cover/(w*h), fill };
}

async function inspect(pathname, n, maxBytes) {
  const asset = await fs.readFile(pathname);
  assert(asset.length <= maxBytes, `${pathname}: asset exceeds ${maxBytes} bytes`);
  const raster = sharp(asset), meta = await raster.metadata();
  assert(meta.format === "webp" && meta.width === n && meta.height === n && meta.hasAlpha,
    `${pathname}: must be ${n}×${n} WebP with alpha`);
  const data = await raster.ensureAlpha().raw().toBuffer();
  return inspectAlpha(data,n,n,pathname);
}

async function main() {
  const [season = "winter", ...args] = process.argv.slice(2);
  assert.match(season, /^[a-z0-9-]+$/);
  const drinks = args.length ? args : ["nutcracker", "peppermint", "gingerbread", "amaretto"];
  assert.equal(new Set(drinks).size, drinks.length, "Drink slugs must be unique");
  for (const drink of drinks) {
    assert.match(drink,/^[a-z0-9-]+$/);
    const asset = (...p) => path.join(root,"public","assets","colattao",...p,season,drink+".webp");
    const portrait = await inspect(asset("collection"),720,150000);
    const sprite = await inspect(asset("game"),256,30000);
    assert(Math.abs(portrait.aspect-sprite.aspect) <= .08,`${drink}: sprite and portrait silhouette drift`);
    console.log(`${drink}: alpha verified; portrait margin ${portrait.margin}px, sprite margin ${sprite.margin}px`);
  }
  console.log("Pass: mechanical gate only. Review photographic realism and actual gameplay separately.");
}
if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) await main();
