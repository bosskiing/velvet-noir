---
name: velvet-noir
description: Edit a vertical short with the Velvet Noir Remotion template. Warm red studio, cream titles, paper cutaways, phone walkthroughs and curved word captions. Use for Velvet Noir edits, setup, previews and MP4 exports.
---

# Velvet Noir

Use [Bahasa Indonesia](README.md) or [English](README.en.md) for commands, timing units and layer conventions. The composition is `VelvetNoir`. Its editable example is [example.json](example.json).

1. Use an isolated working copy of this whole directory for each job. Keep the installed skill, originals and example untouched. Review the local scripts, then run `npm run setup` inside the copy with Node 22+ and npm. If asked only for installation, check the demo with `npm run still -- --frame=30` and stop there.
2. For an edit, inspect the supplied footage and choose the final cut before generating overlays. Use the final 9:16 cut at 30 fps. Measure its frame count. Use supplied timings or transcribe the final audio with an available authorized tool. Never infer quotes, claims or personal data from the demo. Keep footage, transcripts, credentials and outputs out of Git and external services unless specifically authorized.
3. Run `npm run footage -- "path/to/cut.mp4" 210 "TITLE"` with the real frame count and title. Optionally append the path to a JSON word array from the guide. This starts a clean timeline without demo content. Edit `src/project.json`. Keep one continuous voice track, including during inserts. Use the `voice` override for a separate mix. Check for double music.
4. Open on a short cream title. Time the small camera push to a stressed syllable. On a studio shot, use at most two prints. Switch to paper for a single note or a phone insert for a precise walkthrough. Check the hand lettering clears the label. Use the warm wall behind the subject. For foreground PNG masks the person must be opaque and the rest transparent. For an exact behind-subject effect use an aligned transparent video or create per-frame masks with an available local segmentation tool. If neither is available, use the regular video layout and disclose the difference. Never reuse masks or highlight coordinates from another cut.
5. Retain only approved CTA text. Match each highlight to the original image coordinates and its spoken cue. Keep caption groups short. Run `npm run check` and inspect stills around cuts, edges, long lines, row changes and the closing action. Change frame numbers as needed. Check both sides of camera moves.
6. For a requested export run `npm run render` in a fresh output directory. Verify the MP4 plays, check the audio against first and last cues and inspect 1080 × 1920, 30 fps and track duration with a media probe. Report the file location and any missing capability. Do not post or push the edit.
