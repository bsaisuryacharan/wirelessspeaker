import { writeFile } from "node:fs/promises";
import { resolve } from "node:path";
import { pathToFileURL } from "node:url";

const serverEntry = `${pathToFileURL(resolve("dist/server/index.js")).href}?export=${Date.now()}`;
const { default: worker } = await import(serverEntry);
const response = await worker.fetch(
  new Request("http://localhost/", { headers: { accept: "text/html" } }),
  { ASSETS: { fetch: async () => new Response("Not found", { status: 404 }) } },
  { waitUntil() {}, passThroughOnException() {} },
);

if (!response.ok) throw new Error(`Static HTML render failed with status ${response.status}`);
const html = await response.text();
if (!html.includes("<main") || !html.includes("/media/noctra-s1-story-master.mp4")) {
  throw new Error("Static HTML render is missing the NOCTRA S1 experience or root asset paths");
}
await writeFile(resolve("dist/client/index.html"), html, "utf8");
console.log("Exported Vercel static entry at dist/client/index.html");
