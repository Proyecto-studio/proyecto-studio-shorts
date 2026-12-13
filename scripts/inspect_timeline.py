import json
from pathlib import Path
t = json.load(open(Path("src/creacion/timeline.json"), encoding="utf-8"))
print("total", t["total"], "frames", t["totalFrames"])
for s in t["scenes"]:
    print(f"{s['id']:10s} {s['start']:7.2f} -> {s['end']:7.2f}  ({s['dur']:5.1f}s)  {s['label']}")
print()
for b in t["beats"]:
    print(f"{b['id']} {b['start']:7.2f} +{b['dur']:5.2f}  [{b['who']:8s}] {b['text']}")
