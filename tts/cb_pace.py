import json, time, torch, torchaudio as ta
from chatterbox.tts import ChatterboxTTS
m = ChatterboxTTS.from_pretrained(device="cuda")
L = [l.replace('"', "") for l in json.load(open("tts/human/coldopen.json", encoding="utf-8"))]
for name, ex, cfg, maxc, gap in [("A2_slower", 0.55, 0.6, 180, 0.45), ("A3_story", 0.7, 0.55, 180, 0.5)]:
    chunks, cur = [], ""
    for l in L:
        if cur and len(cur) + len(l) > maxc: chunks.append(cur); cur = l
        else: cur = (cur + " " + l).strip()
    chunks.append(cur)
    t0 = time.time(); parts = []
    for c in chunks:
        parts += [m.generate(c, exaggeration=ex, cfg_weight=cfg), torch.zeros(1, int(m.sr * gap))]
    w = torch.cat(parts, dim=1); ta.save(f"tts/human/{name}.wav", w, m.sr)
    print(f"{name}: {w.shape[-1]/m.sr:.1f}s in {time.time()-t0:.0f}s", flush=True)
