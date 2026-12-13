#!/usr/bin/env python3
"""Rellena out/player.html con los datos del timeline y la fuente local.

Uso:  python scripts/make_player.py
"""
from __future__ import annotations

import base64
import json
import shutil
import subprocess
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / "out"

CAPITULOS = {
    "titulo": ("GÉNESIS 1", "La Creación"),
    "vacio": ("EN EL PRINCIPIO", "Todo estaba en silencio"),
    "luz": ("DÍA 1", "La luz y las tinieblas"),
    "cielo": ("DÍA 2", "El firmamento"),
    "tierra": ("DÍA 3", "La tierra y el mar"),
    "plantas": ("DÍA 3", "Hierba, flores y frutos"),
    "lumbreras": ("DÍA 4", "Sol, luna y estrellas"),
    "peces": ("DÍA 5", "Peces y aves"),
    "animales": ("DÍA 6", "Los animales"),
    "hombre": ("DÍA 6", "A imagen y semejanza"),
    "final": ("Y ERA BUENO", "El principio de tu historia"),
}

PREGUNTAS = [
    {
        "q": "¿Qué creó Dios en el primer día?",
        "a": ["La luz", "Los peces", "Los animales", "Las plantas"],
        "ok": 0,
        "ref": "«Dijo Dios: Sea la luz». Génesis 1:3",
    },
    {
        "q": "¿Qué separó Dios en el segundo día?",
        "a": [
            "Las aguas de arriba y las de abajo",
            "El día y la noche",
            "La tierra y el mar",
            "El hombre y la mujer",
        ],
        "ok": 0,
        "ref": "Génesis 1:6-8",
    },
    {
        "q": "¿De qué formó Dios al hombre?",
        "a": ["Del polvo de la tierra", "De una nube", "Del agua del mar", "De una flor"],
        "ok": 0,
        "ref": "Génesis 2:7",
    },
    {
        "q": "¿Qué puso Dios en el cielo el cuarto día?",
        "a": [
            "El sol, la luna y las estrellas",
            "Peces y aves",
            "Árboles y flores",
            "Animales de toda especie",
        ],
        "ok": 0,
        "ref": "Génesis 1:14-19",
    },
    {
        "q": "¿Qué dijo Dios al terminar la creación?",
        "a": [
            "Que todo era bueno en gran manera",
            "Que faltaba la noche",
            "Que llovería cuarenta días",
            "Que descansaran para siempre",
        ],
        "ok": 0,
        "ref": "Génesis 1:31",
    },
]


def main() -> None:
    OUT.mkdir(parents=True, exist_ok=True)
    timeline = json.loads((ROOT / "src/creacion/timeline.json").read_text(encoding="utf-8"))
    beats = timeline["beats"]

    capitulos = []
    for i, escena in enumerate(timeline["scenes"]):
        label, title = CAPITULOS.get(escena["id"], (escena["label"], escena["title"]))
        inicio = 0.0 if escena["id"] == "titulo" else escena["start"]
        capitulos.append(
            {
                "label": label,
                "title": title,
                "start": round(inicio, 3),
                "thumb": f"thumbs/c{i + 1:02d}.jpg",
            }
        )

    cues = []
    for i, b in enumerate(beats):
        fin = b["start"] + b["dur"] + 0.45
        if i + 1 < len(beats):
            fin = min(fin, beats[i + 1]["start"] - 0.05)
        cues.append(
            {
                "start": round(b["start"], 3),
                "dur": round(max(1.0, fin - b["start"]), 3),
                "text": b["text"],
            }
        )

    fuente = base64.b64encode((ROOT / "public/fonts/Fredoka-Bold.ttf").read_bytes()).decode("ascii")

    html = (ROOT / "scripts/player-template.html").read_text(encoding="utf-8")
    html = html.replace("__FONTFREDOKA__", fuente)
    html = html.replace("__CHAPTERS__", json.dumps(capitulos, ensure_ascii=False))
    html = html.replace("__CUES__", json.dumps(cues, ensure_ascii=False))
    html = html.replace("__QUESTIONS__", json.dumps(PREGUNTAS, ensure_ascii=False))
    (OUT / "player.html").write_text(html, encoding="utf-8")

    # póster a partir del still del título (o del video final)
    poster = OUT / "still_120.png"
    if poster.exists():
        try:
            from PIL import Image

            Image.open(poster).convert("RGB").save(OUT / "poster.jpg", quality=88)
        except Exception:
            shutil.copyfile(poster, OUT / "poster.jpg")
    elif (OUT / "la-creacion.mp4").exists() and not (OUT / "poster.jpg").exists():
        subprocess.run(
            [
                "ffmpeg", "-y", "-v", "error", "-ss", "4", "-i",
                str(OUT / "la-creacion.mp4"), "-frames:v", "1",
                str(OUT / "poster.jpg"),
            ],
            check=False,
        )

    print(f"player.html listo · {len(capitulos)} capítulos · {len(cues)} subtítulos")


if __name__ == "__main__":
    main()
