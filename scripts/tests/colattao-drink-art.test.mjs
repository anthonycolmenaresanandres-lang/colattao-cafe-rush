import assert from "node:assert/strict";
import test from "node:test";
import { inspectAlpha } from "../check-colattao-drink-art.mjs";

const n = 256;
function rgba(mask) {
  const a = new Uint8Array(n*n*4);
  for (let y=0; y<n; y++) for (let x=0; x<n; x++)
    if (mask(x,y)) a[(y*n+x)*4+3]=255;
  return a;
}
const round = (x,y) => (x-128)**2 + (y-128)**2 < 105**2;
test("accepts a single isolated subject with transparent edges", () => {
  assert.ok(inspectAlpha(rgba(round),n,n,"cutout").margin >= 7);
});
test("rejects an opaque image", () => {
  assert.throws(() => inspectAlpha(rgba(() => true),n,n,"opaque"), /occupancy/);
});
test("rejects a paper card even when the corners are transparent", () => {
  assert.throws(() => inspectAlpha(rgba((x,y) => x>18 && x<238 && y>24 && y<232),n,n,"paper card"), /rectangular backing/);
});
test("rejects art bleeding to the canvas boundary", () => {
  assert.throws(() => inspectAlpha(rgba((x,y) => round(x+24,y)),n,n,"clipped"), /clipping/);
});
