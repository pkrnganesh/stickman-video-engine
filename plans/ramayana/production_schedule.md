# Ramayana: Production Schedule and Pipeline

## Conventions

- **Episode ids:** `ram01` … `ram30`. That gives composition ids `ep-ram01`, `thumb-ram01` and `sheet-ram01`, following the `ep.id.replace(/_/g,"-")` rule in `Root.tsx`.
- **Working directory:** all commands run from `stickman/`.
- **GPU rule:** the laptop does one heavy job at a time. That covers narration, Whisper sync, renders and Telugu narration. Never queue a render while TTS is running, or while another session is rendering.

## Measured baseline (from existing episodes)

| Step | Measurement | Source |
|---|---|---|
| Narrator pace | `03_british_wise` reads at **~143 wpm raw**; after `finish_human.py … 0.9` it is **~129 wpm** | Jensen: 1,114 words → 467 s raw → 519 s mastered |
| Words for 10–11 min | **1,300–1,450 words** (≈ 85–100 scenes) | as above |
| Narration time | `narrate_clone.py` ran at **~4.5× real time** on the RTX 3050 (53 chunks, 35.4 min for 7.8 min raw) | `out/jensen/qwen_narrate_log.txt` |
| Narration for 1,350 words | ≈ 9.4 min raw audio, so **≈ 40–45 min GPU** | extrapolated |
| Mastering and Whisper sync | ≈ 2–3 min (GPU Whisper via `.venv-indic`) | README / `finish_human.py` |
| Full render (10 min) | **~35–45 min** on this laptop. Expect +10–25 % on war episodes with crowds and glows until U29. | given |

---

## Per-episode pipeline

| # | Step | Command / action | Time (hands-on / machine) |
|---|---|---|---|
| 1 | **Research and fact sheet.** Read the sargas in Dutt and cross-check Griffith. Fill in `out/ram01/fact_check.md`, the same as `out/jensen/fact_check.md`: claim, Kanda.sarga, ✅/⚠️. Note every "popular version differs" line. | Manual + Claude | 1–1.5 h |
| 2 | **Narration script.** Start from the beat list in `episodes.md`. Target 1,300–1,450 words, in the house style: short declarative lines, one idea per shot, numbers spelled out where the TTS needs them. | `plans/ramayana/epNN_script.md` (as `ep01_script_draft.md`) | 2–3 h |
| 3 | **Scene file.** Write `src/episodes/ram01.ts` in the `jensen.ts` format: `ch/pr/lb/sg/tx/card/chapter` helpers, the `cast` of Looks from `cast_and_sets.md`, and `bg`/`cam`/`items` per line. Register it in `Root.tsx` and `scripts/export_script.ts` (or once in the U-P2 registry). | Claude writes, user reviews | 2–4 h |
| 4 | **Export the script.** Check the last line of `script_annotated.md`: "N lines · W words". W must be 1,300–1,450. | `node scripts/export_script.ts ram01` | 1 min |
| 5 | **Sensitivity and respect pass.** Run the checklist below on `script_annotated.md` and the scene file. | Manual | 20 min |
| 6 | **Visual review before voice.** Scrub in Studio and render the contact sheet. This catches layout problems before GPU time is spent. A scratch voice is optional: `scripts/scratch_voice.ps1` + `scripts/build_scratch.py`. | `npm run studio` · contact sheet `sheet-ram01` | 30–60 min |
| 7 | **Narrate** (GPU, unattended). The run is resumable: chunks are cached in `out/ram01/parts_03_british_wise/`. | `.venv-qwen/Scripts/python -I -X utf8 tts/narrate_clone.py ram01 03_british_wise` | 40–45 min machine |
| 8 | **Master, slow to 0.9 and sync.** This writes `out/ram01/voice_human.wav` and re-times every shot. | `python -I tts/finish_human.py ram01 0.9` | 3 min machine |
| 9 | **Listen-through.** Check names (pronunciation list), dropped words and odd emphasis. Fix a line by deleting its cached chunk and re-running step 7 (it resumes), then step 8. | Manual | 15–20 min |
| 10 | **Add the outro tail.** ⚠ **This must run before the render**, because it lengthens `timings.json`'s `total`, which sets the composition length. | `node scripts/add_outro.js ram01` (12.6 s default) | 1 s |
| 11 | **Render** (GPU, unattended). | `npx remotion render src/index.ts ep-ram01 out/ram01/ram01_final.mp4 --concurrency=75%` | 35–45 min machine |
| 12 | **Music bed.** Write `out/ram01/music_plan.json` (scene index → YouTube Audio Library track, like `out/jensen/music_plan.json`). Use the series theme under the title card, a tense track for confrontations and a gentle one for the ashram scenes. | `python -I scripts/mix_music.py ram01 out/ram01/ram01_final.mp4 out/ram01/ram01_upload.mp4` | 15 min + 2–4 min machine |
| 13 | **Captions.** | `node scripts/make_srt.js ram01 out/ram01/ram01.en.srt` | 1 s |
| 14 | **Thumbnail** (2 variants, pick one; A/B test with YouTube "Test & compare"). | `npx remotion still src/index.ts thumb-ram01 out/ram01/thumbnail_A.png --props="{\"variant\":0}"` | 20–30 min |
| 15 | **Upload kit.** Write `out/ram01/youtube_kit.json` (title options, intro chapter, tags), then generate the description with chapter timestamps. | `python -I -X utf8 scripts/yt_metadata.py ram01` | 15 min |
| 16 | **Upload.** Mark it "**No, it's not made for kids**". Add it to the master series playlist and its Kanda playlist. End screen: next episode + playlist. Upload the SRT. Post the pinned comment. Schedule the publish. | YouTube Studio | 20 min |
| 17 | **Shorts** (2–3 per episode). | existing `Short.tsx` + `scripts/short_words.py` workflow | 1 h + ~5 min render each |

**Per episode:**
- About **9–12 h hands-on**, mostly research, script and scene writing, which Claude does most of.
- About **1 h 30 min of GPU time** (narration ~45 min + sync 3 min + render ~40 min).
- Run the GPU steps 7 → 8 → 10 → 11 as one overnight chain, after confirming no other render is running.

### Respect and sensitivity checklist (step 5)
- [ ] No `smug`/`shock` and no `grin:true` on Rama, Sita, Lakshmana, Bharata, Hanuman or any deity (the `dignified:true` flag is set in their Looks).
- [ ] No blood, no wounds, no severed parts. Strikes use `fx` flash or dust.
- [ ] Every ⚠ scene for this episode in `episodes.md` uses its listed treatment.
- [ ] Every non-Valmiki detail is either removed or flagged in the narration ("later tellers add…").
- [ ] Rakshasas are designed as fantasy beings, not dark-skinned humans.
- [ ] No text, design or music taken from any TV serial, film or channel.
- [ ] The fact sheet has no unresolved ⚠️ rows on facts that are spoken aloud.
- [ ] Names are spelled consistently in `t` (the captions read from it).

---

## Pre-launch (before Ep 1)

| When | Task |
|---|---|
| Week of Nov 30, 2026 | Approve this plan and answer the open questions (see the summary at the end of this file). |
| Dec 1 – Dec 14 | **Engine Sprint 1** (`animation_upgrades.md`): U2, U3, U9, the U6 Tier-A sets, U1, U5, U7, U8, U4, U19, U28, U24, U27, plus the lite pieces Eps 1–3 need (U10a rakshasa, U16-lite, U21-lite chariot, U22-lite birds). |
| Dec 2 (GPU free) | **Name-pronunciation test:** one sentence per name from `cast_and_sets.md` §6 through `narrate_clone.py`, about 5 min of GPU. Fill the U-P1 respelling map from it. |
| Dec 15 – Dec 31 | Produce Eps 1, 2 and 3 completely. This is the **launch buffer**, and Ep 1 also serves as the render-time benchmark. Render a 60–90 s series trailer Short from them. |
| ~Dec 28 | Publish the trailer Short and create all playlists (empty Kanda playlists can stay private until they have episodes). |

## Release cadence

**Recommended: 2 episodes a week (Mon and Thu), starting Monday, Jan 4, 2027.**

Why not daily, as with the money stories:
- Each episode carries about 1.5 h of GPU time and 9–12 h of writing.
- Engine sprints 2–4 have to overlap with the releases.
- At 2 a week, the whole epic lands in 15 weeks and ends **right around Rama Navami 2027** (mid-April; confirm the exact date in a panchang).

| Episode | Release (2/week) | Must be finished by | Engine dependency |
|---|---|---|---|
| Ep 1 | Mon Jan 4, 2027 | Dec 31 | Sprint 1 |
| Ep 2 | Thu Jan 7 | Dec 31 | Sprint 1 |
| Ep 3 | Mon Jan 11 | Dec 31 | Sprint 1 (incl. U21-lite chariot, shiva bow) |
| Ep 4 | Thu Jan 14 | Jan 9 | — |
| Ep 5 | Mon Jan 18 | Jan 13 | U17-lite citizen crowd (first item of Sprint 2) |
| Ep 6 | Thu Jan 21 | Jan 16 | — |
| Ep 7 | Mon Jan 25 | Jan 20 | — |
| Ep 8 | Thu Jan 28 | Jan 23 | **Sprint 2 complete by Jan 18** (rakshasa, Bird rig, panchavati) |
| Ep 9 | Mon Feb 1 | Jan 27 | multi-head (Trishira, Ravana) |
| Ep 10 | Thu Feb 4 | Jan 30 | flying chariot U12/U21, lanka + ravanaCourt |
| Ep 11 | Mon Feb 8 | Feb 3 | vanara (silhouettes), ashokaVatika |
| Ep 12 | Thu Feb 11 | Feb 6 | vanara full |
| Ep 13 | Mon Feb 15 | Feb 10 | — |
| Ep 14 | Thu Feb 18 | Feb 13 | **Sprint 3 complete by Feb 8** (ocean, cave, peak) + army crowd |
| Ep 15 | Mon Feb 22 | Feb 17 | size keys, flight |
| Ep 16 | Thu Feb 25 | Feb 20 | — |
| Ep 17 | Mon Mar 1 | Feb 24 | city fire U13 |
| Ep 18 | Thu Mar 4 | Feb 27 | **Sprint 4 complete by Feb 22** (crowd, battle, setu, battlefield) |
| Ep 19 | Mon Mar 8 | Mar 3 | setu U15 |
| Ep 20 | Thu Mar 11 | Mar 6 | — |
| Ep 21 | Mon Mar 15 | Mar 10 | giant U16 |
| Ep 22 | Thu Mar 18 | Mar 13 | mountainPeak |
| Ep 23 | Mon Mar 22 | Mar 17 | — |
| Ep 24 | Thu Mar 25 | Mar 20 | head regrow U20 |
| Ep 25 | Mon Mar 29 | Mar 24 | golden fire |
| Ep 26 | Thu Apr 1 | Mar 27 | **Sprint 5 by Mar 22** (arms 1000, Kailasa) |
| Ep 27 | Mon Apr 5 | Mar 31 | sun prop, vajra |
| Ep 28 | Thu Apr 8 | Apr 3 | — |
| Ep 29 | Mon Apr 12 | Apr 7 | Bhudevi throne U25 |
| Ep 30 | Thu Apr 15 | Apr 10 | light column U26 |
| "Ramayana in 15 min" recap | ~Apr 19 | Apr 16 | none (existing shots) |

**Buffer rule:** always keep **3 finished episodes** ahead of release. If the buffer drops to 1:
- slip to 1 episode a week for 2 weeks, rather than rush a war episode;
- never cut the fact-check or the sensitivity pass.

**Alternatives:**
- **3 a week (Mon, Wed, Fri):** finishes in 10 weeks (mid-March). This is only realistic once all engine sprints are done, so start in mid-February with 6 episodes banked.
- **Diwali 2027 target:** start at 2 a week in late July 2027, so that Ep 25 (the homecoming) lands on the week of Diwali (late Oct / early Nov; confirm the date).
- **Hanuman Jayanti (Chaitra Purnima, late April 2027):** a good date for a "Hanuman's whole story" compilation, re-cut from Eps 12, 14–17, 22 and 27 with no new animation.

### A typical week at 2 a week

| Day | Hands-on | Overnight GPU |
|---|---|---|
| Mon | Publish Ep N (scheduled). Research and script Ep N+3. | — |
| Tue | Scene file for Ep N+3. Studio review. | narrate → sync → outro → render Ep N+3 |
| Wed | Listen-through and fixes for Ep N+3. Music, SRT, thumbnail, kit. Shorts from Ep N+1. | (re-render if fixes are needed) |
| Thu | Publish Ep N+1. Research and script Ep N+4. Engine sprint work. | — |
| Fri | Scene file for Ep N+4. | narrate → sync → outro → render Ep N+4 |
| Sat | Finish Ep N+4. Engine sprint work. | Telugu narration of Ep N−1 (if that track runs) |
| Sun | Engine sprint work and buffer. | Telugu render |

---

## Telugu track (required) and Hindi (optional)

Telugu is required for every episode. The narrator voice is chosen in `telugu_voice.md`; if it is not IndicF5, step 4 below uses that voice's script instead.

The Telugu track uses the existing `lego_te` pattern. It starts after Ep 3's English version is final and runs one week behind English.

1. Translate the lines into `src/episodes/ram01_te.lines.json`, one per scene, with numbers spelled out. Translate chapter titles. Add a labels map for on-screen text (U30).
2. Create `src/episodes/ram01_te.ts`, copying the shape of `lego_te.ts`, and register it.
3. `copy src\episodes\ram01_te.lines.json out\ram01_te\lines.json`
4. Narrate with `.venv-indic/Scripts/python -I -X utf8 tts/narrate_te.py ram01_te`. That takes ~25 min GPU per 10 min of audio, and it is resumable.
5. Render `npx remotion render src/index.ts ep-ram01-te out/ram01_te/final.mp4 --concurrency=75%` (~40 min).
6. Thumbnail `thumb-ram01-te` (variant with the Telugu font). Telugu SRT via `make_srt.js` (from the Telugu `lines.json`).

Added cost per episode: ~2 h translation and review plus ~65 min GPU. At 2 English episodes a week, the Telugu track fits on weekends at 1 a week. It catches up after the English run ends in April.

**Hindi:** this first needs a fixed Hindi narrator voice. Clone it once with IndicF5, the same way `tts/voices/te_narrator.wav` was made, and get the user's sign-off on the voice. After that, the steps are the same as Telugu, plus U30 (the Devanagari font subset).

---

## Questions to settle before Sprint 1

These are repeated from the summary.

1. Should this run on the current money-story channel, or on a new dedicated channel? The two audiences are very different, and mixing them can confuse YouTube's recommendations.
2. Rama's skin tone: dusky blue (`#6f86b0`, the traditional iconography made subtle) or a natural dark brown (skin 3)?
3. Shambuka (Ep 29): a brief neutral mention (the default), or leave it out?
4. Cadence and target date: 2 a week, ending at Rama Navami (recommended), or a Diwali-2027 schedule?
5. Telugu track (decided: yes). Same channel with multi-language audio, or a separate Telugu channel? And which narrator voice (`telugu_voice.md`)?
6. Quoted dialogue: narrator-only reported speech (recommended, reverent and consistent), or a few short lines per episode using the Qwen CustomVoice preset speakers, as `narrate_clone.py`'s `CHARACTERS` map allows?
