import { cp, writeFile } from "node:fs/promises";
import { resolve } from "node:path";
import { pathToFileURL } from "node:url";

const repository =
  process.env.GITHUB_REPOSITORY?.split("/")[1] ?? "wirelessspeaker";
const basePath = `/${repository}`;
const serverEntry = `${pathToFileURL(resolve("dist/server/index.js")).href}?export=${Date.now()}`;
const { default: worker } = await import(serverEntry);

const response = await worker.fetch(
  new Request(`http://localhost${basePath}/`, {
    headers: { accept: "text/html" },
  }),
  {
    ASSETS: {
      fetch: async () => new Response("Not found", { status: 404 }),
    },
  },
  {
    waitUntil() {},
    passThroughOnException() {},
  },
);

if (!response.ok) {
  throw new Error(`Static HTML render failed with status ${response.status}`);
}

const html = await response.text();
if (!html.includes("<main") || !html.includes(`${basePath}/media/noctra-s1-story-master.mp4`)) {
  throw new Error("Static HTML render is missing the NOCTRA S1 experience or Pages asset prefix");
}

await writeFile(resolve("dist/client/index.html"), html, "utf8");
await cp(
  resolve(`dist/client/${repository}/_next`),
  resolve("dist/client/_next"),
  { recursive: true },
);
console.log(`Exported dist/client/index.html for ${basePath}/`);
