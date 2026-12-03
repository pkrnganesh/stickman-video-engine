"""Design narrator voices from text descriptions, then read a sample with each (Qwen3-TTS, Apache-2.0).

usage (from stickman/):
  .venv-qwen/Scripts/python -I -X utf8 tts/design_voices.py design   # 1.7B VoiceDesign -> tts/voices/designed/XX_ref.wav
  .venv-qwen/Scripts/python -I -X utf8 tts/design_voices.py read     # 0.6B Base clones each ref -> out/voice_styles/XX_raw.wav

Stage 2 is exactly how full episodes would be narrated (a stable cloned voice, fast on a 4 GB GPU),
so the samples sound like the real channel would. The voices are synthetic: designed from a text
description, not copied from any real person.
"""
import os, sys, time
import numpy as np, soundfile as sf, torch
from qwen_tts import Qwen3TTSModel

REF_TEXT = ("Every great company has a moment where everything could have gone wrong. "
            "This is the story of one of those moments, and of the people who refused to give up.")
SAMPLE = ("In 1993, three engineers sat down in a roadside diner with six hundred dollars and an idea. "
          "Everyone told them it would fail. Three years later, they were thirty days away from running out of money. "
          "But what happened next would change the entire technology industry. "
          "And it started with one decision, that nobody else was brave enough to make.")

STYLES = [
    ("01_deep_cinematic", "A deep, resonant male voice in his forties. Cinematic documentary narrator, slow and weighty, "
                          "rich low tone, deliberate dramatic pauses, serious and captivating."),
    ("02_warm_storyteller", "A warm, friendly American man in his thirties. Conversational YouTube storyteller, relaxed and "
                            "engaging, a slight smile in the voice, natural rhythm, like telling a great story to a friend."),
    ("03_british_wise", "An older British man with a refined, calm Received Pronunciation accent. Gentle, wise and full of "
                        "quiet wonder, like a classic nature documentary narrator. Soft, measured, elegant."),
    ("04_suspense_crime", "A low, slightly gravelly American man. Hushed, suspenseful true-crime narrator, slow and tense, "
                          "dark and mysterious, building tension in every sentence."),
    ("05_energetic_explainer", "An energetic young American man in his twenties. Fast, punchy, enthusiastic YouTube explainer, "
                               "crisp diction, high energy, exciting and modern."),
    ("06_news_anchor", "A confident, authoritative American male news anchor in his forties. Clear, polished broadcast "
                       "delivery, measured pace, trustworthy and professional."),
    ("07_female_warm", "A warm, intelligent American woman in her thirties. Calm and clear documentary narrator, elegant, "
                       "engaging and sincere, smooth mid-range voice."),
    ("08_female_british", "A composed British woman in her forties with a crisp, sophisticated accent. Polished, articulate "
                          "documentary narrator, calm authority and quiet intensity."),
    ("09_old_grandfather", "An elderly American man in his sixties. Deep, slightly raspy, wise grandfather storyteller, "
                           "unhurried and emotional, every word carries experience."),
    ("10_epic_history", "A powerful baritone male narrator. Epic history documentary, grand, intense and inspiring, "
                        "strong projection, building excitement toward a dramatic climax."),
]

REF_DIR, OUT_DIR = "tts/voices/designed", "out/voice_styles"
os.makedirs(REF_DIR, exist_ok=True); os.makedirs(OUT_DIR, exist_ok=True)
stage = sys.argv[1]
t0 = time.time()

if stage == "design":
    dev = "cuda:0"
    try:
        m = Qwen3TTSModel.from_pretrained("Qwen/Qwen3-TTS-12Hz-1.7B-VoiceDesign", device_map=dev, dtype=torch.bfloat16)
    except torch.cuda.OutOfMemoryError:
        torch.cuda.empty_cache(); dev = "cpu"
        m = Qwen3TTSModel.from_pretrained("Qwen/Qwen3-TTS-12Hz-1.7B-VoiceDesign", device_map=dev, dtype=torch.float32)
    print("VoiceDesign on", dev, flush=True)
    for name, desc in STYLES:
        p = f"{REF_DIR}/{name}_ref.wav"
        if os.path.exists(p): continue
        torch.manual_seed(7)
        wavs, sr = m.generate_voice_design(text=REF_TEXT, instruct=desc, language="English")
        sf.write(p, wavs[0].astype(np.float32), sr)
        print(f"designed {name}  {(time.time()-t0)/60:.1f} min", flush=True)

elif stage == "read":
    m = Qwen3TTSModel.from_pretrained("Qwen/Qwen3-TTS-12Hz-0.6B-Base", device_map="cuda:0", dtype=torch.bfloat16)
    for name, _ in STYLES:
        p = f"{OUT_DIR}/{name}_raw.wav"
        if os.path.exists(p): continue
        prompt = m.create_voice_clone_prompt(ref_audio=f"{REF_DIR}/{name}_ref.wav", ref_text=REF_TEXT)
        torch.manual_seed(11)
        wavs, sr = m.generate_voice_clone(text=SAMPLE, language="English", voice_clone_prompt=prompt)
        sf.write(p, wavs[0].astype(np.float32), sr)
        print(f"read {name}  {(time.time()-t0)/60:.1f} min", flush=True)
