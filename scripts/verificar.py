#!/usr/bin/env python3
"""Comprobaciones rápidas del video y sus entregables.

Uso:  python scripts/verificar.py
"""
from __future__ import annotations

import json
import subprocess
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / "out"

OK = "\033[92mOK\033[0m"
WARN = "\033[93mAVISO\033[0m"
FAIL = "\033[91mFALLO\033[0m"


def ffprobe(path: Path) -> dict:
    cmd = [
        "ffprobe", "-v", "error", "-print_format", "json",
        "-show_format", "-show_streams", str(path),
    ]
    data = subprocess.run(cmd, capture_output=True, text=True, check=True).stdout
    return json.loads(data)


def main() -> int:
    fallos = 0

    tl = json.loads((ROOT / "src/creacion/timeline.json").read_text(encoding="utf-8"))
    if tl["totalFrames"] == 5400 and tl["fps"] == 30:
        print(f"{OK} timeline: {tl['totalFrames']} frames @ {tl['fps']} fps (180 s)")
    else:
        print(f"{FAIL} timeline inesperado: {tl['totalFrames']} frames @ {tl['fps']} fps")
        fallos += 1

    for nombre in ["la-creacion.mp4", "player.html", "poster.jpg", "la-creacion.srt",
                   "master.wav", "voz.wav", "musica.wav", "guion.md", "LEEME.txt"]:
        p = OUT / nombre
        if p.exists() and p.stat().st_size > 0:
            print(f"{OK} {nombre} ({p.stat().st_size / 1e6:.1f} MB)")
        else:
            print(f"{FAIL} falta {nombre}")
            fallos += 1

    for i in range(1, 12):
        p = OUT / "thumbs" / f"c{i:02d}.jpg"
        if not p.exists():
            print(f"{FAIL} falta miniatura {p.name}")
            fallos += 1

    video = OUT / "la-creacion.mp4"
    if video.exists():
        try:
            info = ffprobe(video)
            dur = float(info["format"]["duration"])
            v = next((s for s in info["streams"] if s["codec_type"] == "video"), None)
            a = next((s for s in info["streams"] if s["codec_type"] == "audio"), None)
            if 179.9 <= dur <= 180.1:
                print(f"{OK} duración del video: {dur:.2f} s")
            else:
                print(f"{FAIL} duración del video: {dur:.2f} s (se esperaban 180 s)")
                fallos += 1
            if v and v["width"] == 1280 and v["height"] == 720:
                print(f"{OK} resolución: {v['width']}x{v['height']} · {v.get('codec_name')}")
            else:
                print(f"{WARN} resolución: {v and (v['width'], v['height'])}")
            if a:
                print(f"{OK} audio: {a.get('codec_name')} · {a.get('sample_rate')} Hz · {a.get('channels')} canales")
            else:
                print(f"{FAIL} el video no tiene pista de audio")
                fallos += 1
        except FileNotFoundError:
            print(f"{WARN} ffprobe no está en el PATH; no se pudo medir el video")

    print("\nListo." if fallos == 0 else f"\n{fallos} problema(s) detectado(s).")
    return 0 if fallos == 0 else 1


if __name__ == "__main__":
    try:
        sys.exit(main())
    except subprocess.CalledProcessError as exc:  # pragma: no cover
        print(f"{FAIL} ffprobe falló: {exc}")
        sys.exit(1)
