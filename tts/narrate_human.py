"""Natural-sounding English narration with Chatterbox (MIT) on the GPU.

usage (from stickman/):
  .venv-cb/Scripts/python -I tts/narrate_human.py <episodeId>
then (shot timing + mastering are done by tts/finish_human.ps1, or run the two steps it lists)

Why it sounds less "AI":
  - reads whole passages (2-3 sentences) so intonation flows across sentences
  - expressive delivery (exaggeration) from Chatterbox's human-recorded built-in voice
  - longer, varied pauses before chapter/text cards; each character speaks dialogue in its own voice
Resumable: chunks are cached in out/<id>/parts_human/.
"""
import copy, json, os, sys, time
import torch, torchaudio as ta
from chatterbox.tts import ChatterboxTTS

ep = sys.argv[1]
meta = json.load(open(f"out/{ep}/lines_meta.json", encoding="utf-8"))
parts = f"out/{ep}/parts_human"; os.makedirs(parts, exist_ok=True)

NARRATOR = dict(exaggeration=0.55, cfg_weight=0.6)
CHARACTER_VOICES = {  # reference clips for dialogue (original synthetic voices, no real person cloned)
    "ole": "tts/samples/kokoro_bm_george.wav",
    "godt": "tts/samples/kokoro_am_puck.wav",
    "designer": "tts/samples/kokoro_af_bella.wav",
    "jorgen": "tts/samples/kokoro_am_michael.wav",
}
MAX_CHARS = 180

# ---- group lines into chunks --------------------------------------------
chunks = []  # {text, speaker, gap}
cur = None
for m in meta:
    text = m["t"].replace('"', "").replace("“", "").replace("”", "").replace("...", ",").strip()
    if m["kind"] == "narration":
        if cur and len(cur["text"]) + len(text) <= MAX_CHARS:
            cur["text"] += " " + text
            continue
        if cur: chunks.append(cur)
        cur = {"text": text, "speaker": None, "gap": 0.42}
    else:
        if cur: chunks.append(cur); cur = None
        gap = {"chapter": 0.8, "title": 0.9, "card": 0.75, "dialog": 0.5}[m["kind"]]
        chunks.append({"text": text, "speaker": m["speaker"] if m["kind"] == "dialog" else None, "gap": gap})
if cur: chunks.append(cur)
json.dump(chunks, open(f"out/{ep}/chunks_human.json", "w", encoding="utf-8"), indent=1, ensure_ascii=False)

# ---- synthesize -----------------------------------------------------------
model = ChatterboxTTS.from_pretrained(device="cuda" if torch.cuda.is_available() else "cpu")
narrator_conds = model.conds  # prepare_conditionals() makes a new object, so this stays intact
char_conds = {}
t0 = time.time()
for i, c in enumerate(chunks):
    p = f"{parts}/{i:03d}.wav"
    if os.path.exists(p):
        continue
    spk = c["speaker"]
    if spk and spk in CHARACTER_VOICES:
        if spk not in char_conds:
            model.prepare_conditionals(CHARACTER_VOICES[spk], exaggeration=0.7)
            char_conds[spk] = model.conds
        model.conds = char_conds[spk]
        kw = dict(exaggeration=0.7, cfg_weight=0.5)
    else:
        model.conds = narrator_conds
        kw = NARRATOR
    torch.manual_seed(1000 + i)
    w = model.generate(c["text"], **kw)
    w = torch.cat([w, torch.zeros(1, int(model.sr * c["gap"]))], dim=1)
    ta.save(p, w, model.sr)
    print(f"{i+1}/{len(chunks)}  {(time.time()-t0)/60:.1f} min", flush=True)

full = torch.cat([ta.load(f"{parts}/{i:03d}.wav")[0] for i in range(len(chunks))], dim=1)
ta.save(f"out/{ep}/voice_human_raw.wav", full, model.sr)
print(f"done: {len(chunks)} chunks, {full.shape[-1]/model.sr/60:.1f} min raw")
