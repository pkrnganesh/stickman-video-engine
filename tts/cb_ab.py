import json, time, torch, torchaudio as ta
from chatterbox.tts import ChatterboxTTS
m = ChatterboxTTS.from_pretrained(device="cuda")
L = json.load(open("tts/human/coldopen.json", encoding="utf-8"))
# group lines into ~2-3 sentence chunks so delivery flows
chunks, cur = [], ""
for l in L:
    l = l.replace('"', "")
    if cur and len(cur) + len(l) > 230: chunks.append(cur); cur = l
    else: cur = (cur + " " + l).strip()
chunks.append(cur)
for name, ref, ex, cfg in [("A_builtin", None, 0.6, 0.4), ("B_channel", "tts/samples/kokoro_am_fenrir.wav", 0.65, 0.4)]:
    if ref: m.prepare_conditionals(ref, exaggeration=ex)
    else: m.conds = ChatterboxTTS.from_pretrained(device="cuda").conds
    t0 = time.time(); parts = []
    for c in chunks:
        w = m.generate(c, exaggeration=ex, cfg_weight=cfg)
        parts += [w, torch.zeros(1, int(m.sr * 0.35))]
    w = torch.cat(parts, dim=1)
    ta.save(f"tts/human/{name}.wav", w, m.sr)
    print(f"{name}: {w.shape[-1]/m.sr:.1f}s audio in {time.time()-t0:.1f}s", flush=True)
