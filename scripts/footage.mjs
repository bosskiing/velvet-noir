// Start with edited media instead of inheriting the sample storyline.
import {
  readFileSync,
  existsSync,
  copyFileSync,
  constants,
  writeFileSync,
  mkdirSync,
} from "node:fs";
import { extname } from "node:path";
import assert from "node:assert/strict";
const [source, count, title, wordsPath] = process.argv.slice(2);
const duration = Number(count);
const config = "src/project.json";
assert(
  source && title && Number.isInteger(duration) && duration > 0,
  'npm run footage -- video.mp4 FRAME_COUNT "TITLE" [words.json]',
);
const existing = existsSync(config) ? readFileSync(config, "utf8") : null;
assert(
  existing === null || existing === readFileSync("example.json", "utf8"),
  "An edit exists. Start in a fresh copy.",
);
const ext = extname(source).toLowerCase();
assert([".mp4", ".mov", ".webm"].includes(ext), "Use MP4, MOV or WebM");
const video = "take" + ext;
const captions = [];
let line = [],
  previous = -1;
if (wordsPath) {
  for (const { text, startMs } of JSON.parse(readFileSync(wordsPath, "utf8"))) {
    const word = text.trim(),
      f = Math.round(startMs * 0.03);
    assert(
      Number.isFinite(startMs) && startMs >= 0 && f >= previous && f < duration,
      "Check word times",
    );
    if (!word) continue;
    if (
      line.length >= 4 ||
      f - previous > 21 ||
      line.map((w) => w[1]).join(" ").length + word.length > 21
    )
      line = [];
    if (!line.length) captions.push(line);
    line.push([f, word]);
    previous = f;
  }
}
const data = {
  duration,
  video,
  alpha: false,
  matte: "",
  music: "",
  captions,
  ...{ voice: "", keywords: [], scenes: [{ start: 0, type: "studio", title }] },
};
mkdirSync("public", { recursive: true });
copyFileSync(source, "public/" + video, constants.COPYFILE_EXCL);
writeFileSync(config, JSON.stringify(data, null, 2) + "\n");
console.log(
  "Created a local edit. Customize src/project.json before rendering.",
);
await import('./prepare.mjs');
