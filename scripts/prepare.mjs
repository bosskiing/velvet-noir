import {
  existsSync,
  readFileSync,
  writeFileSync,
  copyFileSync,
  mkdirSync,
  statSync,
  constants,
} from "node:fs";
import { resolve, sep } from "node:path";
import assert from "node:assert/strict";

const cfg = "src/project.json";
if (!existsSync(cfg))
  copyFileSync("example.json", cfg, constants.COPYFILE_EXCL);
const project = JSON.parse(readFileSync(cfg, "utf8"));
const {
  duration,
  video,
  matte,
  alpha,
  captions,
  snaps = [],
  chimes = [],
} = project;
const red = true;
const frame = (n) =>
  assert(
    Number.isInteger(n) && n >= 0 && n < duration,
    "Frame outside timeline: " + n,
  );
const ordered = (ns) =>
  ns.forEach((n, i) => {
    frame(n);
    if (i) assert(n >= ns[i - 1], "Sort events by frame");
  });
assert(
  Number.isInteger(duration) && duration > 0,
  "duration must be a positive frame count",
);
assert(!(matte && alpha), "Choose either PNG masks or alpha video");
assert(!(matte || alpha) || video, "Masks require a video");
assert(
  Array.isArray(captions) &&
    captions.every(
      (l) =>
        Array.isArray(l) &&
        l.length &&
        l.every((w) => typeof w[1] === "string"),
    ),
  "Expected groups of [frame,word]",
);
ordered(captions.flat().map((w) => w[0]));
ordered(snaps);
ordered(chimes);
function media(path) {
  if (!path) return;
  const dest = resolve("public", path);
  assert(
    dest.startsWith(resolve("public") + sep) &&
      existsSync(dest) &&
      statSync(dest).isFile(),
    "Missing local file in public/: " + path,
  );
}
const base = "public/_set/";
mkdirSync(base, { recursive: true });
mkdirSync("out", { recursive: true });
for (const key of ["room", "paper"]) {
  const file = key + ".webp";
  if (!existsSync(base + file))
    writeFileSync(
      base + file,
      Buffer.from(readFileSync("src/" + file + ".b64", "utf8"), "base64"),
      { flag: "wx" },
    );
}
const accent = red ? "#b72237" : "#116bf4";
const rows = ["Pembuka", "Isi cerita", "Penutup"]
  .map(
    (label, i) =>
      '<g transform="translate(28 ' +
      (226 + i * 148) +
      ')"><rect rx="18" width="544" height="126" fill="#ffffff"/><circle cx="65" cy="63" r="33" fill="' +
      accent +
      '"/><text x="65" y="74" text-anchor="middle" fill="white" font-size="32">' +
      (i + 1) +
      '</text><text x="128" y="76" fill="#132238" font-size="36">' +
      label +
      "</text></g>",
  )
  .join("");
if (!existsSync(base + "list.svg"))
  writeFileSync(
    base + "list.svg",
    '<svg xmlns="http://www.w3.org/2000/svg" width="600" height="830" font-family="sans-serif" font-weight="bold"><rect width="600" height="830" fill="' +
      (red ? "#f4e6d4" : "#e2edff") +
      '"/><rect width="600" height="165" fill="' +
      accent +
      '"/><text fill="white" x="42" y="104" font-size="44">Storyboard</text>' +
      rows +
      '<path d="M52 728H548" stroke="#c1cad9" stroke-width="8"/><path d="M52 728H381" stroke="' +
      accent +
      '" stroke-width="8"/></svg>',
    { flag: "wx" },
  );

const cuts = [];
{
  const { scenes, keywords } = project;
  assert(
    scenes[0]?.start === 0 && Array.isArray(keywords),
    "Begin scenes at 0 and supply keywords",
  );
  ordered(scenes.map((s) => s.start));
  scenes.forEach((s, i) => {
    cuts.push(s.start);
    const end = scenes[i + 1]?.start ?? duration;
    assert(
      end > s.start && ["studio", "phone", "paper"].includes(s.type),
      "Invalid scene",
    );
    if (s.button) {
      frame(s.click);
      assert(s.click >= s.start && s.click < end, "CTA click outside scene");
    }
    if (s.type === "studio" && matte)
      for (let f = s.start; f < end; f++) media(matte + "/" + f + ".png");
    assert(!(s.image && s.clip), "Choose one insert");
    [s.image, s.clip, ...(s.photos || [])].forEach(media);
    if (s.rows?.length) {
      assert(
        (s.image || s.clip) && s.sourceWidth > 0,
        "Rows need media and sourceWidth",
      );
      ordered(s.rows.map((r) => r[0]));
      for (const [f, y, h] of s.rows)
        assert(f >= s.start && f < end && y >= 0 && h > 0, "Invalid highlight");
    }
  });
}
// Synthesize a quiet backing rhythm and timed accents, without any voice samples.
if (project.music === "_set/pulse.wav") {
  assert(
    duration <= 18000,
    "For projects over 10 min use a custom mix or disable pulse.wav",
  );
  const rate = 24000,
    count = (duration * rate) / 30,
    pcm = new Float32Array(count);
  const tone = (f, hz, amplitude, decay, slide = 0) => {
    const start = Math.round((f * rate) / 30);
    for (let i = 0; i < rate * 1.4 && i + start < count; i++) {
      const t = i / rate;
      pcm[i + start] +=
        amplitude *
        Math.sin(2 * Math.PI * (t * hz + slide * (1 - Math.exp(-30 * t)))) *
        Math.exp(-t * decay) *
        Math.min(1, i / 50);
    }
  };
  const beat = red ? 18.75 : 15;
  for (let i = 0; i * beat < duration; i++) {
    const root = (
      red ? [110, 82.407, 130.813, 98] : [146.832, 110, 164.814, 130.813]
    )[Math.floor(i / 4) % 4];
    tone(i * beat, root, 0.12, 6);
    tone((i + 0.5) * beat, root * [2, 3, 4, 6][i % 4], 0.05, 5);
  }
  for (const f of cuts) tone(f, 60, 0.32, 10, 4);
  for (const f of snaps) {
    tone(f, 680, 0.28, 72, 2);
    tone(f, 214, 0.2, 55);
  }
  for (const f of chimes) {
    tone(f, 880, 0.13, 6);
    tone(f + 2, 1320, 0.085, 6);
  }
  const data = Buffer.alloc(44 + count * 2);
  data.write("RIFF");
  data.writeUInt32LE(data.length - 8, 4);
  data.write("WAVEfmt ", 8);
  data.writeUInt32LE(16, 16);
  data.writeUInt16LE(1, 20);
  data.writeUInt16LE(1, 22);
  data.writeUInt32LE(rate, 24);
  data.writeUInt32LE(rate * 2, 28);
  data.writeUInt16LE(2, 32);
  data.writeUInt16LE(16, 34);
  data.write("data", 36);
  data.writeUInt32LE(count * 2, 40);
  for (let i = 0; i < count; i++)
    data.writeInt16LE(
      Math.round(32000 * Math.tanh(pcm[i]) * Math.min(1, (count - i) / 4800)),
      44 + 2 * i,
    );
  writeFileSync(base + "pulse.wav", data);
}
[
  video,
  project.voice,
  project.audio,
  project.music,
  project.footer,
  project.avatar,
].forEach(media);
console.log("OK • " + duration + " frames • 1080 × 1920 • 30 fps");
