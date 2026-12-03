"""Add a background-music bed that ducks under the narrator, then mux it into the rendered video.

usage (from stickman/):
  python -I scripts/mix_music.py <episodeId> <rendered.mp4> <out.mp4>
Music plan: out/<id>/music_plan.json  ->  [{"scene": 0, "track": "public/music/x.mp3"}, ...]
(each entry starts at that scene's first frame and runs until the next entry; crossfades 1.5 s)

Mix (modelled on the reference video): music ~22 dB under the voice while he speaks,
swelling back up in pauses, title cards and chapter breaks. Ducking keys off the voice track only.
"""
import json, subprocess, sys

ep, video, out = sys.argv[1], sys.argv[2], sys.argv[3]
tm = json.load(open(f"src/episodes/{ep}.timings.json"))
plan = json.load(open(f"out/{ep}/music_plan.json"))
voice = f"public/{tm['audio']}"
total = tm["total"]
XF = 1.5

starts = [0.0 if i == 0 else tm["scenes"][p["scene"]]["s"] - 0.4 for i, p in enumerate(plan)]
ends = starts[1:] + [total]

args, filt, labels = ["ffmpeg", "-v", "error", "-y", "-i", video, "-i", voice], [], []
for k, p in enumerate(plan):
    args += ["-stream_loop", "-1", "-i", p["track"]]
    idx = k + 2
    st, en = starts[k], ends[k]
    dur = en - st + (XF if k < len(plan) - 1 else 0)
    fade_out_at = max(0, dur - (XF if k < len(plan) - 1 else 3.0))
    filt.append(
        f"[{idx}:a]aresample=48000,aformat=channel_layouts=stereo,loudnorm=I=-20:TP=-3,"
        f"atrim=0:{dur:.3f},asetpts=PTS-STARTPTS,afade=t=in:d={XF if k else 0.8},"
        f"afade=t=out:st={fade_out_at:.3f}:d={XF if k < len(plan) - 1 else 3.0},"
        f"adelay={int(st * 1000)}|{int(st * 1000)}[m{k}]"
    )
    labels.append(f"[m{k}]")
filt.append(f"{''.join(labels)}amix=inputs={len(labels)}:normalize=0,volume=6dB[bed]")
filt.append("[1:a]aresample=48000,aformat=channel_layouts=stereo[vkey]")
# duck: fast-ish attack, slow release so music doesn't pump between words
filt.append("[bed][vkey]sidechaincompress=threshold=0.015:ratio=12:attack=40:release=650:makeup=1[duck]")
filt.append("[0:a][duck]amix=inputs=2:normalize=0,loudnorm=I=-14:TP=-1.5:LRA=11[aout]")
args += ["-filter_complex", ";".join(filt), "-map", "0:v", "-map", "[aout]", "-c:v", "copy", "-c:a", "aac", "-b:a", "192k",
         "-t", f"{total:.3f}", out]
subprocess.run(args, check=True)
print("music mixed ->", out)
