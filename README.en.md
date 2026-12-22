[Bahasa Indonesia](README.md)　·　**English**

# Velvet Noir

Warm red studio, cream titles, paper cutaways, phone walkthroughs and curved word captions.

**Remotion　/　9:16　/　1080 × 1920　/　30 fps**

![Velvet Noir · 4 frames](preview.svg)

## Use with an AI agent

> Install Velvet Noir from https://github.com/bosskiing/velvet-noir as a skill. Read SKILL.md, set up a fresh working copy and check a sample frame. Use only my new footage when editing. Keep my files local.

The agent needs repository access, a shell and permission to install packages. A link alone cannot change an agent. If it supports a skills directory, install the entire repository under `velvet-noir` with [SKILL.md](SKILL.md) at its root. Otherwise use a working copy and tell the agent to read that file for each job.

## Try the seven-second example

Use Git, Node.js 22 or later and npm. Allow network access for packages and the first browser download. Linux needs the shared libraries for headless Chrome. Work in a new folder.

```sh
git clone https://github.com/bosskiing/velvet-noir.git
cd velvet-noir
npm run setup
npm run still -- --frame=30
```

Setup installs the locked dependencies, prepares local assets and creates `src/project.json` from [example.json](example.json) if missing. Inspect `out/preview.png`. Use `npm run studio` for the timeline or `npm run render` for `out/film.mp4`. Save previous outputs first.

## Start your edit

In a fresh setup, supply a finished vertical cut, the actual frame count at 30 fps, a short title and optionally a word timing file. Here 210 frames means seven seconds.

```sh
npm run footage -- "../take.mp4" 210 "IDE" "../words.json"
```

Omit the last argument if you have no transcript. The optional file contains words with start times in milliseconds on the edited timeline.

```json
[{"text":"Satu","startMs":0},{"text":"ide","startMs":420}]
```

The helper copies the source into `public/` and replaces only an untouched demo configuration. It refuses to replace an existing edit. It does not transcribe audio or extract people. Use your editor or agent for those steps.

## Customize the timeline

- Edit `src/project.json`. Use paths relative to `public/`. Frame numbers start at zero. `duration` counts frames. Group synchronized words in `captions`, for example `[[[0,"Satu"],[13,"ide"]]]`. Each group stays until the next. Use a group with an empty word for a pause.
- `video` supplies the picture and default audio. Set `voice` to replace the audio throughout. For transparent footage set `alpha` to true and supply a separate mix if needed. Or set `matte` to a folder such as `masks` with full-frame RGBA files `0.png`, `1.png` and so on. Align masks before zoom. Use only one method.
- For the synthesized backing track use `music` set to `_set/pulse.wav`. Adjust `gain` from 0 to 1. `snaps` and `chimes` contain frame numbers. Use an empty string to disable music, or a local music filename. Reserve `public/_set/` for generated assets.
- Order `scenes` by absolute `start` frame, beginning at zero. Each scene ends at the next start. A `studio` scene takes `title`, `zoom` (0–2), optional `photos` (up to two), and optional `cta`, `button`, `click` and `after`. Add emphasized terms to `keywords`. Plain video appears in a frame. For a full cutout, masks must be opaque on the person and transparent elsewhere for every studio frame.
- `paper` and `phone` accept `number`, `title`, an `image` or a muted `clip`, plus `note` and `label`. Set `sourceWidth` to the original width in pixels. Each entry of `rows` is `[absoluteFrame, topY, height]` in original pixels. Adjust `noteY` and `labelY` in canvas pixels. The two generated backgrounds are decoded locally from the WebP text files in `src/`.

Run `npm run check` after changes. Inspect text, cutout edges, highlight placement and sound before delivery. Keep `public/`, `src/project.json` and `out/` private. They are ignored by Git. Only synthetic examples are included. No account keys are needed for the example.
