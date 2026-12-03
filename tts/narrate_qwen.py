"""Channel narrator: Qwen3-TTS (Apache-2.0) preset voice "ryan" on the GPU.

usage (from stickman/):
  .venv-qwen/Scripts/python -I -X utf8 tts/narrate_qwen.py <episodeId>
  python -I tts/finish_human.py <episodeId> 1.0      # mastering + line every shot up with the voice

Reads 2-3 sentences at a time so intonation flows; quoted dialogue is spoken by a different
preset voice per character. Resumable: chunks cached in out/<id>/parts_qwen/.
Writes out/<id>/voice_human_raw.wav (the input finish_human.py expects).
"""
import json, os, sys, time
import numpy as np, soundfile as sf, torch
from qwen_tts import Qwen3TTSModel

ep = sys.argv[1]
meta = json.load(open(f"out/{ep}/lines_meta.json", encoding="utf-8"))
parts = f"out/{ep}/parts_qwen"; os.makedirs(parts, exist_ok=True)

NARRATOR = ("ryan", os.environ.get("QWEN_STYLE") or "Narrate like a gripping YouTube documentary storyteller: warm, confident, natural pauses, varied emphasis.")
CHARACTERS = {
    "ole": ("dylan", "An old, stern carpenter scolding his son, firm and disappointed."),
    "godt": ("eric", "A young man, a little embarrassed."),
    "designer": ("serena", "A worried young designer, pleading, then reluctantly agreeing."),
    "jorgen": ("aiden", "A calm, confident new CEO asking a pointed question."),
}
MAX_CHARS = 200

chunks, cur = [], None
for m in meta:
    text = m["t"].replace('"', "").replace("“", "").replace("”", "").replace("...", ",").strip(" ,")
    if m["kind"] == "narration":
        if cur and len(cur["text"]) + len(text) <= MAX_CHARS:
            cur["text"] += " " + text; continue
        if cur: chunks.append(cur)
        cur = {"text": text, "who": None, "gap": 0.45}
    else:
        if cur: chunks.append(cur); cur = None
        gap = {"chapter": 0.9, "title": 1.0, "card": 0.8, "dialog": 0.55}[m["kind"]]
        chunks.append({"text": text, "who": m["speaker"] if m["kind"] == "dialog" else None, "gap": gap})
if cur: chunks.append(cur)
json.dump(chunks, open(f"out/{ep}/chunks_qwen.json", "w", encoding="utf-8"), indent=1, ensure_ascii=False)

model = Qwen3TTSModel.from_pretrained("Qwen/Qwen3-TTS-12Hz-0.6B-CustomVoice", device_map="cuda:0", dtype=torch.bfloat16)
t0, SR = time.time(), None
for i, c in enumerate(chunks):
    p = f"{parts}/{i:03d}.wav"
    if os.path.exists(p):
        continue
    spk, style = CHARACTERS.get(c["who"], NARRATOR) if c["who"] else NARRATOR
    torch.manual_seed(2000 + i)
    wavs, SR = model.generate_custom_voice(text=c["text"], speaker=spk, language="English", instruct=style)
    a = np.concatenate([wavs[0].astype(np.float32), np.zeros(int(SR * c["gap"]), np.float32)])
    sf.write(p, a, SR)
    print(f"{i+1}/{len(chunks)}  {(time.time()-t0)/60:.1f} min", flush=True)

full = [sf.read(f"{parts}/{i:03d}.wav", dtype="float32") for i in range(len(chunks))]
SR = full[0][1]
out = np.concatenate([a for a, _ in full])
sf.write(f"out/{ep}/voice_human_raw.wav", out, SR)
print(f"done: {len(chunks)} chunks, {len(out)/SR/60:.1f} min")
