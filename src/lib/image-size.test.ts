import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { imageSize } from "./image-size.ts";

const read = (path: string) =>
  new Uint8Array(readFileSync(new URL(`../../public${path}`, import.meta.url)));

test("reads a JPEG", () => {
  assert.deepEqual(imageSize(read("/images/drawings/wc-fire.jpg")), {
    width: 900,
    height: 678,
  });
});

test("reads a PNG", () => {
  assert.deepEqual(imageSize(read("/images/home/portrait.png")), {
    width: 480,
    height: 720,
  });
});

test("returns null for anything else", () => {
  assert.equal(imageSize(new Uint8Array([1, 2, 3])), null);
  assert.equal(imageSize(read("/images/brand/terrazzo.svg")), null);
});

test("does not run off the end of a cut-off JPEG", () => {
  const whole = read("/images/drawings/wc-fire.jpg");
  assert.equal(imageSize(whole.slice(0, 12)), null);
});
