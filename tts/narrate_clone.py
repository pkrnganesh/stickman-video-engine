"""Channel narrator: the designed "British wise" voice (Qwen3-TTS 0.6B Base, Apache-2.0) on the GPU.

usage (from stickman/):
  .venv-qwen/Scripts/python -I -X utf8 tts/narrate_clone.py <episodeId> [voiceName]
  python -I tts/finish_human.py <episodeId> 1.0      # mastering + line every shot up with the voice

voiceName defaults to 03_british_wise (tts/voices/designed/<name>_ref.wav, made by design_voices.py).
Narration is read 2-3 sentences at a time; quoted dialogue uses the CustomVoice preset speakers.
Resumable: chunks cached by text in out/<id>/parts_<voice>/. Writes out/<id>/voice_human_raw.wav.
"""
import gc, hashlib, json, os, sys, time
import numpy as np, soundfile as sf, torch
from qwen_tts import Qwen3TTSModel

ep = sys.argv[1]
VOICE = sys.argv[2] if len(sys.argv) > 2 else "03_british_wise"
REF_TEXT = ("Every great company has a moment where everything could have gone wrong. "
            "This is the story of one of those moments, and of the people who refused to give up.")
CHARACTERS = {
    "ole": "dylan", "godt": "eric", "designer": "serena", "jorgen": "aiden",
}
MAX_CHARS = 200

meta = json.load(open(f"out/{ep}/lines_meta.json", encoding="utf-8"))
parts = f"out/{ep}/parts_{VOICE}"; os.makedirs(parts, exist_ok=True)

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
json.dump(chunks, open(f"out/{ep}/chunks_{VOICE}.json", "w", encoding="utf-8"), indent=1, ensure_ascii=False)

t0 = time.time()
def part(i):  # cache by content, so editing one line only re-reads that line
    c = chunks[i]
    return f"{parts}/" + hashlib.md5(f"{c['who']}|{c['text']}|{c['gap']}".encode()).hexdigest()[:12] + ".wav"
def save(i, wav, sr, gap):
    a = np.concatenate([wav.astype(np.float32), np.zeros(int(sr * gap), np.float32)])
    sf.write(part(i), a, sr)
    print(f"{i+1}/{len(chunks)}  {(time.time()-t0)/60:.1f} min", flush=True)

# pass 1: narrator (cloned designed voice)
todo = [i for i, c in enumerate(chunks) if not c["who"] and not os.path.exists(part(i))]
if todo:
    m = Qwen3TTSModel.from_pretrained("Qwen/Qwen3-TTS-12Hz-0.6B-Base", device_map="cuda:0", dtype=torch.bfloat16)
    prompt = m.create_voice_clone_prompt(ref_audio=f"tts/voices/designed/{VOICE}_ref.wav", ref_text=REF_TEXT)
    for i in todo:
        torch.manual_seed(3000 + i)
        wavs, sr = m.generate_voice_clone(text=chunks[i]["text"], language="English", voice_clone_prompt=prompt)
        save(i, wavs[0], sr, chunks[i]["gap"])
    del m; gc.collect(); torch.cuda.empty_cache()

# pass 2: character dialogue (preset voices)
todo = [i for i, c in enumerate(chunks) if c["who"] and not os.path.exists(part(i))]
if todo:
    m = Qwen3TTSModel.from_pretrained("Qwen/Qwen3-TTS-12Hz-0.6B-CustomVoice", device_map="cuda:0", dtype=torch.bfloat16)
    for i in todo:
        torch.manual_seed(3000 + i)
        wavs, sr = m.generate_custom_voice(text=chunks[i]["text"], speaker=CHARACTERS.get(chunks[i]["who"], "aiden"), language="English")
        save(i, wavs[0], sr, chunks[i]["gap"])

full = [sf.read(part(i), dtype="float32") for i in range(len(chunks))]
SR = full[0][1]
out = np.concatenate([a for a, _ in full])
sf.write(f"out/{ep}/voice_human_raw.wav", out, SR)
print(f"done: {len(chunks)} chunks, {len(out)/SR/60:.1f} min")
