# Telugu narration voice: options and test (28 Nov 2026)

Telugu is **required** for every Ramayana episode, released alongside the English one. This file records which narrator voices were tested and what each costs.

**Listening page:** `stickman/tts/te_ram/compare.html`
- Every candidate reads the same 5 sentences of Ep 1 in Telugu (`tts/te_ram/passage.txt`).
- Each clip is an `.mp3` next to the page; the original `.wav` files are kept too.
- Pick by ear. A native Telugu listener should judge pronunciation, gravitas and naturalness. A machine score (Whisper-small) is unreliable for Telugu, so it was not used.

## Decision (28 Nov 2026)

**Chosen voice: Maya 2 Native, built-in voice `Malini`** (female, tagged "steady narrator"), picked by the user by ear from the comparison.
- Settings used for the samples: `lang="te"`, `voice="Malini"`, `normalize=True`, `seed=0`, no reference audio.
- **Runs on the laptop** (decided 28 Nov 2026, after the user compared the laptop and online samples by ear and approved). The official engine needs ~7.7 GB of VRAM, so a custom low-memory runner is used instead:
  - `tts/maya_lowmem.py`: int8 backbone (bitsandbytes), text embeddings on the CPU, fp16 depth decoder, Mimi decoder on the CPU, plain eager decoding with the engine's default sampler (cb0 temp 0.9, top-k 64, presence penalty 0.8 over 12 frames; depth temp 0.7, top-k 64; controlled stop). Loop guards are not ported.
  - `tts/narrate_te_maya.py <id>`: the drop-in replacement for `narrate_te.py`. It writes the same `public/voice_<id>.wav` and `src/episodes/<id>.timings.json`, and is resumable via `out/<id>/parts_te_maya/`. `--test N` narrates only the first N lines to `out/<id>/te_maya_test.wav`.
  - Its own environment is `C:\Users\potha\maya_lab`: a venv with torch 2.8.0+cu126 and transformers 5.6.2, the maya3 repo clone, and the model cache in `hf/` (~9 GB in total). Run it from `stickman/`: `C:\Users\potha\maya_lab\venv\Scripts\python tts/narrate_te_maya.py <id>`.
  - Measured: 2.7 GB peak VRAM; ~3 min to load the model, then ~3.3 s of compute per 1 s of speech, so ≈ 35–40 min per 10-minute episode.
  - The seed base is 20261128 (per line: + 1000 × the line index), so reruns are reproducible.
- Samples: `tts/te_ram/C_laptop_malini_short.*` and `C_laptop_malini_long.*` (laptop), `B_maya2_Malini.*` (online demo).
- Long test passage: `tts/te_ram/passage_long.txt`.

## Candidates

| # | Voice | Tested? | License / cost | Runs on this laptop (RTX 3050, **4 GB**)? | Notes |
|---|---|---|---|---|---|
| A | **IndicF5** (AI4Bharat) cloning `tts/voices/te_narrator.wav` (a Parler "Prakash" clip) | ✅ `A_indicf5_current_*` | MIT, free | ✅ yes (≈ 25 min GPU per 10 min audio) | The current channel voice (`lego_te`). The reference clip is only 5.6 s and is a news-style read, which limits gravitas. |
| B | **Maya 2 Native** (maya-research, released Oct 2026) built-in voices: Vasant, Anirban, Sreekar, Satvik, Siddhant, Malini | ✅ `B_maya2_*` | Apache-2.0, free, commercial use allowed | The official engine ❌ needs ~7.7 GB VRAM (9.2 GB peak). ✅ Our low-memory runner (`tts/maya_lowmem.py`) fits in 2.7 GB. | Newest open model with Telugu-trained voices. The model card tags Vasant, Anirban and Malini as "steady narrator". Supports zero-shot cloning from a 3–10 s clip. Samples were made through the free Hugging Face Space `hugging-apps/maya2-native`. |
| C | **Sarvam Bulbul** (v3 / v4-flash) | ❌ needs your sign-up | Paid API: ₹20–30 per 10,000 characters, with free trial credits. Exported audio may be used commercially (Sarvam licensing page). | ✅ (cloud API) | India's leading Indic TTS, with several Telugu voices. One Telugu episode (~9–11k characters) costs ≈ ₹20–35, so ≈ ₹1,000 for all 30. |
| D | **Google Cloud TTS, Chirp 3 HD** (te-IN) | ❌ needs a Google Cloud account with billing on | 1M characters a month free, then US$30 per 1M | ✅ (cloud API) | The free tier would cover all 30 Telugu episodes. The style is more "assistant" than storyteller. |
| E | ElevenLabs v3 / v4 | ❌ | Paid subscription | ✅ (cloud) | Telugu is listed, but no independent Telugu tests were found. It loses to Sarvam in Sarvam's own (biased) Indian-language benchmark. |
| — | Indic Parler-TTS (Prakash, Lalitha) | not re-run | Apache-2.0 | probably | The package was uninstalled during the disk cleanup. Reinstalling it risks breaking `.venv-indic`'s transformers version. It is effectively what A already clones. |
| ✗ | MMS-TTS (Meta), XTTS-v2, F5-TTS, Fish Speech | — | **non-commercial** | — | Excluded: cannot be used on a monetised channel. |
| ✗ | Qwen3-TTS (the English channel voice) | — | Apache-2.0 | ✅ | Doesn't support Telugu. |

## If Maya 2 wins the listening test

It won't fit the 4 GB GPU as documented. Ways to run it:

1. **The Hugging Face Space API** (what the samples used). It is free but limited by daily ZeroGPU quota, and it is a public demo that can change or go down. A Hugging Face PRO account raises the quota. This is fine for a test, but risky as the only production path.
2. **A rented GPU** (any 12 GB+ card, e.g. an L4 or A10). Narrating one 10-minute episode should take only minutes, so the cost per episode is cents. This is the most reliable route.
3. **Try a quantized variant locally.** This is unverified. It needs a test run, and may not fit or may sound worse.

Pipeline impact: a new `tts/narrate_te_maya.py` that writes the same outputs as `narrate_te.py` (`public/voice_<id>.wav` + `src/episodes/<id>.timings.json`), so render, SRT and upload stay unchanged.

## Consistency rule

Pick **one** Telugu narrator voice and keep it for all 30 episodes, just as the English series is locked to `03_british_wise`. If a cloud service is chosen, save the exact model and speaker id and the settings (pace, pitch) in this file.
