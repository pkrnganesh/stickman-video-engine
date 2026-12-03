# Telugu Ramayana: "living paintings" pipeline (what to keep, how to make an episode)

Set up 28–29 Nov 2026. Episode 1 (`ram01_te`) was made with it. Everything below is needed for the series. Do not delete it.

## What is kept, and why

| Path | Size | Purpose |
|---|---|---|
| `C:\Users\potha\maya_lab\venv` | ~4 GB | Python environment for the Telugu narrator (torch 2.8 cu126, maya3) |
| `C:\Users\potha\maya_lab\hf` | ~5.2 GB | Maya 2 model, the Mimi codec, the speaker encoder |
| `C:\Users\potha\maya_lab\repo` | 1.5 MB | Maya 2 inference code (git clone) |
| `stickman/tts/maya_lowmem.py` | | Low-memory loader that fits the 4 GB GPU |
| `stickman/tts/narrate_te_maya.py` | | Telugu narration (voice Malini), writes the voice wav and timings |
| `stickman/src/painting/PaintingEpisode.tsx` | | The episode engine (camera moves, grades, effects, cards, subtitles) |
| `stickman/src/painting/index.ts` | | Remotion entry; register each new episode here |
| `stickman/src/painting/ram01_te.ts` | | Ep 1 shot list (copy it as the template for Ep 2) |
| `stickman/public/ram01/` | 48 MB | Ep 1 paintings, `CREDITS.json`, `sizes.json`, `drone.wav` |
| `stickman/public/voice_ram01_te.wav`, `src/episodes/ram01_te.timings.json` | 29 MB | Ep 1 narration and timings (needed to re-render) |
| `stickman/out/ram01_te/lines.json`, `parts_te_maya/` | ~60 MB | Ep 1 lines and per-line audio (lets one line be re-narrated without redoing all) |
| `stickman/out/ram01_te/ram01_te_full.mp4` | 906 MB | Finished Ep 1, 1080p, for upload |
| `stickman/tts/te_ram/*.mp3` | small | The voice comparison that chose Malini (`telugu_voice.md`) |

Removed on 29 Nov 2026: the 1-minute look test (video, stills, code, paintings), test narrations, preview copies and logs. About 0.5 GB.

## Making the next episode (example: Ep 2 = `ram02_te`)

1. Write the Telugu script, then save its lines as `stickman/out/ram02_te/lines.json` (one string per line, without CARD/TITLE/CHAPTER tags).
2. Narrate (plugged in; ~26 s per line, ≈ 35–40 min). Run from `stickman/`:
   `C:\Users\potha\maya_lab\venv\Scripts\python tts/narrate_te_maya.py ram02_te`
3. Paintings: only **public domain or CC0** images from Wikimedia Commons, each with its licence checked. Put them in `public/ram02/`, then write `CREDITS.json` and `sizes.json` the same way as `public/ram01/`. Good sources:
   - Category *Chitra Ramayana* (1916)
   - Shangri Ramayana folios (LACMA, The Met)
   - Mewar Ramayana (British Library Add MS 15295–15297)
   - Nainsukh workshop folios (around 1780)
   - Cleveland Museum (CC0)
   
   Skip photos of modern temple paintings (dated 2000s) and anything not family-friendly.
4. Copy `src/painting/ram01_te.ts` to `ram02_te.ts`, then set the shot for each line and the CARD/TITLE/CHAPTER line numbers. Register it in `src/painting/index.ts`. The composition id becomes `ram02-te`.
5. Check stills: `npx remotion still src/painting/index.ts ram02-te out/ram02_te/check.jpg --frame=<n> --scale=0.4`
6. Render (≈ 20 min, ~0.9 GB):
   `npx remotion render src/painting/index.ts ram02-te out/ram02_te/ram02_te_full.mp4 --crf=22`

## Disk

C: drive has ~8 GB free (29 Nov 2026). Each episode needs ~1 GB (render + narration + paintings). Once an episode is uploaded and checked, its `ram0X_te_full.mp4` can be moved off the laptop.
