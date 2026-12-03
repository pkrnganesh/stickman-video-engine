# Stickman channel — video factory

Long-form (8–12 min) faceless "money story" videos in a hand-drawn stickman style,
rendered entirely from code (Remotion). No paid image or animation tools needed.

## Daily workflow (one episode)

1. **Write the episode** — `src/episodes/<id>.ts`
   Each scene = one narration line `t` + what's on screen (background, characters, props,
   labels, counters, charts, camera move). Ask Claude: "new episode about <topic>" and it
   writes this file in the same format as `lego.ts`.
2. **Export the script for the voiceover**
   ```bash
   node scripts/export_script.ts lego
   ```
   → `out/lego/script.txt` (paste into ElevenLabs as-is, one paragraph per shot)
   → `out/lego/script_annotated.md` (same lines with chapter headings + scene notes)
3. **Narrate** with Qwen3-TTS speaker "ryan" (Apache-2.0, the chosen channel voice) on the GPU:
   ```bash
   .venv-qwen/Scripts/python -I tts/narrate_qwen.py lego
   python -I tts/finish_human.py lego
   ```
   Masters the voice like a recorded VO, then lines every shot up with it (GPU Whisper via `.venv-indic`).
   Tweak: `NARRATOR` / `CHARACTERS` at the top of `tts/narrate_qwen.py`.
   (Kokoro and Chatterbox were tried and rejected; their environments and models were deleted on
   2026-11-20 to free disk space. `tts/narrate.py` / `tts/narrate_human.py` need them reinstalled.)
4. **Or use ElevenLabs / your own recording** — download one MP3 of the whole script, then:
   ```bash
   python -I scripts/sync.py lego "C:/path/to/voice.mp3"
   ```
   (transcribes the audio with Whisper and re-times every shot to when its line is spoken)

   Avoid for monetized videos: XTTS-v2, F5-TTS, Fish Speech (non-commercial licenses);
   edge-tts (unofficial Microsoft endpoint, currently blocked with 403).
5. **Render**
   ```bash
   npx remotion render src/index.ts ep-lego out/lego/lego_final.mp4 --concurrency=75%
   ```
6. **Thumbnails**
   ```bash
   npx remotion still src/index.ts thumb-lego out/lego/thumbnail_A.png --props="{\"variant\":0}"
   ```

No voice yet? `scripts/scratch_voice.ps1` + `scripts/build_scratch.py` make a robotic
Windows-TTS track so you can preview timing before ElevenLabs.

## Preview / edit visually

```bash
npm run studio
```
Opens Remotion Studio: scrub the episode, see every scene by name in the timeline.
`sheet-lego` renders a contact sheet of every shot (fast way to review all visuals).

## What's in the box

| File | What it is |
|---|---|
| `src/Character.tsx` | The stickman rig: 10 hair styles, 6 outfits, 8 expressions, 12 poses, blinking, lip-flap talking, walking |
| `src/Backgrounds.tsx` | 16 sets: office (day/night), boardroom, workshop, village, factory, warehouse, toy shop, living room, cinema, chalkboard, sky, street, stage, black, paper |
| `src/Props.tsx` | ~50 props: bricks, money stacks, flying cash, fire, machines, charts, trophies, newspapers, desks, TVs... |
| `src/Scene.tsx` | Turns a scene description into animation (pop/drop/slide entrances, camera push/pan/zoom, labels, counters, animated charts, text cards) |
| `src/Episode.tsx` | Strings scenes together on the voice timing + automatic sound effects |
| `src/Thumbnail.tsx` | Thumbnail templates (big face + bold text) |
| `scripts/` | export script, scratch voice, voice sync |

Scene item timing (`at`) is a **fraction of the shot** (0–1), so choreography survives re-timing to any voice.

## Free stickman tools we looked at

- **kaomei/stickman-video-director** (MIT, GitHub) — Claude Code skill; "Autopilot" mode makes long-form
  narrated videos, but it generates each scene with a paid image model per shot.
- **bassimeledath/stix** (MIT) — stick-figure skill, but makes short 8-second GIF/MP4 clips only.
- CC0 sprite packs (itch.io / OpenGameArt) — PNG game sprites, wrong look for this style.

We built our own rig instead: identical characters every video, zero per-video image cost,
and the style is ours (important for YouTube's "inauthentic content" monetization rules).

## Telugu episodes

Free Telugu narrator: **IndicF5** (AI4Bharat, MIT) on the GPU, cloning one fixed channel voice
(`tts/voices/te_narrator.wav`, made with Indic Parler-TTS speaker "Prakash", Apache-2.0).

1. Translate: `src/episodes/<id>_te.lines.json` (one Telugu line per scene, numbers spelled out),
   and `src/episodes/<id>_te.ts` re-uses the English episode's shots (see `lego_te.ts`).
2. `copy src\episodes\<id>_te.lines.json out\<id>_te\lines.json`
3. Narrate (~25 min for 10 min of audio on the RTX 3050; resumable):
   ```bash
   .venv-indic/Scripts/python -I -X utf8 tts/narrate_te.py lego_te
   ```
4. Render: `npx remotion render src/index.ts ep-lego-te out/lego_te/final.mp4 --concurrency=75%`
5. Thumbnail: `npx remotion still src/index.ts thumb-lego-te out/lego_te/thumbnail_TE.png --props="{\"variant\":2}"`

Notes: both AI4Bharat models are gated — the Hugging Face login on this PC already has access.
They are far too slow on CPU; the venv `.venv-indic` has the CUDA build of torch 2.6.
