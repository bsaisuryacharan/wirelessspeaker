import assert from "node:assert/strict";
import { access, readFile } from "node:fs/promises";
import test from "node:test";

const outputRoot = new URL("../dist/client/", import.meta.url);

test("exports the NOCTRA S1 experience", async () => {
  const html = await readFile(new URL("index.html", outputRoot), "utf8");

  assert.match(html, /<title>NOCTRA S1 — Sound, given form\.<\/title>/);
  assert.match(html, />NOCTRA<\/h1>/);
  assert.match(html, />NOCTRA S1<\/span>/);
  assert.match(html, /media\/noctra-s1-story-master\.mp4/);
});

test("publishes one continuous master film", async () => {
  const html = await readFile(new URL("index.html", outputRoot), "utf8");
  const videoElements = html.match(/<video\b/g) ?? [];

  assert.equal(videoElements.length, 1);
  await access(new URL("media/noctra-s1-story-master.mp4", outputRoot));
});
