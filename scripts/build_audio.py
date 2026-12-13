# -*- coding: utf-8 -*-
"""
Genera la narración (edge-tts), la música ambiental y los efectos de
"LA CREACIÓN" y escribe el timeline que usa la composición de Remotion.

Uso:
    python scripts/build_audio.py            # usa caché de voces
    python scripts/build_audio.py --force    # vuelve a generar las voces
    python scripts/build_audio.py --rate -6% # cambia la velocidad de la voz
"""

import argparse
import asyncio
import json
import math
import re
import subprocess
import sys
from pathlib import Path

import numpy as np

try:
    import edge_tts
except ImportError:
    sys.exit("Falta edge-tts:  python -m pip install edge-tts")

ROOT = Path(__file__).resolve().parents[1]
PUB = ROOT / "public" / "audio"
BEATS = PUB / "beats"
PUB.mkdir(parents=True, exist_ok=True)
BEATS.mkdir(parents=True, exist_ok=True)

SR = 44100
VOICE = "es-MX-JorgeNeural"
GOD_RATE = "-10%"
GOD_PITCH = "-14Hz"

# ---------------------------------------------------------------------------
# GUION  (id, escena, quién, texto)
# ---------------------------------------------------------------------------
GUION = [
    ("b01", "titulo", "narrador", "La Creación. El principio de todo."),

    ("b02", "vacio", "narrador", "En el principio no existía nada. Ni luz, ni tierra, ni vida."),
    ("b03", "vacio", "narrador", "Solo un océano oscuro y en silencio. Y el Espíritu de Dios se movía sobre las aguas."),

    ("b04", "luz", "dios", "Sea la luz."),
    ("b05", "luz", "narrador", "Y la luz apareció. Dios vio que era buena, y separó la luz de las tinieblas."),
    ("b06", "luz", "narrador", "Llamó a la luz día, y a la oscuridad noche. Y hubo tarde y mañana: el primer día."),

    ("b07", "cielo", "dios", "Haya un firmamento en medio de las aguas, que separe las aguas de las aguas."),
    ("b08", "cielo", "narrador", "Y así fue. Dios llamó al firmamento cielos. Y hubo tarde y mañana: el segundo día."),

    ("b09", "tierra", "dios", "Júntense las aguas en un solo lugar, y descúbrase lo seco."),
    ("b10", "tierra", "narrador", "Las aguas se retiraron, y aparecieron la tierra y el mar. Y Dios vio que era bueno."),

    ("b11", "plantas", "dios", "Produzca la tierra hierba, plantas y árboles que den fruto."),
    ("b12", "plantas", "narrador", "Y la tierra se vistió de verde. Brotaron flores, árboles y frutos de toda clase."),

    ("b13", "lumbreras", "dios", "Haya lumbreras en el cielo, para separar el día de la noche."),
    ("b14", "lumbreras", "narrador", "Hizo el sol para gobernar el día, y la luna y las estrellas para alumbrar la noche."),

    ("b15", "peces", "dios", "Llénense las aguas de seres vivientes, y vuelen las aves sobre la tierra."),
    ("b16", "peces", "narrador", "El mar se llenó de peces, y el cielo de aves de todos los colores."),

    ("b17", "animales", "dios", "Produzca la tierra animales vivientes de toda especie."),
    ("b18", "animales", "narrador", "Y aparecieron los animales: grandes y pequeños, mansos y salvajes."),
    ("b19", "animales", "narrador", "Y Dios vio que era bueno."),

    ("b20", "hombre", "dios", "Hagamos al hombre a nuestra imagen y semejanza."),
    ("b21", "hombre", "narrador", "Y formó al hombre del polvo de la tierra, y sopló en él aliento de vida."),
    ("b22", "hombre", "narrador", "Dios creó al hombre y a la mujer, y los bendijo. Les dio un jardín para cuidarlo."),

    ("b23", "final", "narrador", "Y vio Dios todo lo que había hecho, y era bueno en gran manera."),
    ("b24", "final", "narrador", "Este fue el principio de todo... y también el comienzo de tu historia."),
    ("b25", "final", "narrador", "La Creación."),
]

# Escenas: id, título, lead, tail, pausa tras la escena
ESCENAS = [
    ("titulo",    "La Creación",   1.6, 2.2, 0.2),
    ("vacio",     "En el principio", 0.9, 1.0, 0.5),
    ("luz",       "Sea la luz",    0.7, 1.1, 0.5),
    ("cielo",     "El firmamento", 0.8, 1.0, 0.5),
    ("tierra",    "La tierra y el mar", 0.8, 1.0, 0.5),
    ("plantas",   "El jardín despierta", 0.8, 1.0, 0.5),
    ("lumbreras", "Sol, luna y estrellas", 0.8, 1.0, 0.5),
    ("peces",     "Peces y aves",  0.8, 1.0, 0.5),
    ("animales",  "Los animales",  0.8, 1.0, 0.5),
    ("hombre",    "A imagen y semejanza", 0.8, 1.2, 0.5),
    ("final",     "Y era bueno",   0.9, 3.2, 0.0),
]

TITULOS = {
    "titulo": "LA CREACIÓN",
    "vacio": "EN EL PRINCIPIO",
    "luz": "DÍA 1",
    "cielo": "DÍA 2",
    "tierra": "DÍA 3",
    "plantas": "DÍA 3",
    "lumbreras": "DÍA 4",
    "peces": "DÍA 5",
    "animales": "DÍA 6",
    "hombre": "DÍA 6",
    "final": "GÉNESIS 1",
}

# ---------------------------------------------------------------------------
# Voz
# ---------------------------------------------------------------------------
def synth_beat(beat_id: str, who: str, text: str, rate: str, force: bool) -> Path:
    mp3 = BEATS / f"{beat_id}.mp3"
    if mp3.exists() and not force:
        return mp3

    async def run():
        opts = {"rate": rate}
        if who == "dios":
            opts = {"rate": GOD_RATE, "pitch": GOD_PITCH}
        for attempt in range(4):
            try:
                c = edge_tts.Communicate(text, VOICE, **opts)
                await c.save(str(mp3))
                return
            except Exception as exc:  # noqa: BLE001
                print(f"  reintento {attempt + 1}/4 {beat_id}: {exc}")
                await asyncio.sleep(2.5)
        raise RuntimeError(f"No se pudo generar {beat_id}")

    print(f"  voz {beat_id}: {text[:60]}...")
    asyncio.run(run())
    return mp3


def decode(mp3: Path) -> np.ndarray:
    raw = subprocess.run(
        ["ffmpeg", "-v", "error", "-i", str(mp3), "-ac", "1", "-ar", str(SR),
         "-f", "f32le", "-"],
        capture_output=True, check=True,
    ).stdout
    return np.frombuffer(raw, dtype=np.float32).copy()


def normalize(x: np.ndarray, rms_db: float = -18.0, peak: float = 0.92) -> np.ndarray:
    rms = float(np.sqrt(np.mean(x ** 2) + 1e-12))
    target = 10 ** (rms_db / 20)
    x = x * (target / rms)
    m = float(np.max(np.abs(x)) + 1e-9)
    if m > peak:
        x = x * (peak / m)
    return x


def reverb(x: np.ndarray, gains=(0.30, 0.20, 0.13), delays=(0.11, 0.19, 0.33)) -> np.ndarray:
    y = x.copy()
    for g, d in zip(gains, delays):
        n = int(d * SR)
        if n < len(x):
            y[n:] += x[:-n] * g
    return y


def load_voice(beat_id: str, who: str) -> np.ndarray:
    x = decode(BEATS / f"{beat_id}.mp3")
    if who == "dios":
        # refuerzo grave + espacio: voz de "presencia"
        x = reverb(x, gains=(0.34, 0.24, 0.16), delays=(0.13, 0.23, 0.4))
        # suavizado leve para quitar dureza
        k = np.array([0.25, 0.5, 0.25], dtype=np.float32)
        x = np.convolve(x, k, mode="same")
    return normalize(x)


# ---------------------------------------------------------------------------
# Timeline
# ---------------------------------------------------------------------------
def build_timeline(durations: dict, fps: int) -> dict:
    scenes = []
    beats_out = []
    t = 0.9
    for sid, titulo, lead, tail, gap in ESCENAS:
        start = t
        t += lead
        ids = [b for b in GUION if b[1] == sid]
        for i, (bid, _, who, text) in enumerate(ids):
            d = durations[bid]
            beats_out.append({
                "id": bid, "scene": sid, "who": who, "text": text,
                "start": round(t, 3), "dur": round(d, 3),
            })
            t += d
            if i < len(ids) - 1:
                t += 0.28
        end = t + tail
        scenes.append({
            "id": sid, "title": titulo, "label": TITULOS[sid],
            "start": round(start, 3), "end": round(end, 3),
            "dur": round(end - start, 3),
        })
        t = end + gap

    total = round(t + 0.6, 3)
    # si queda corto, alarga el plano final para llegar a 3:00
    if total < 180.0:
        extra = 180.0 - total
        scenes[-1]["end"] = round(scenes[-1]["end"] + extra, 3)
        scenes[-1]["dur"] = round(scenes[-1]["end"] - scenes[-1]["start"], 3)
        total = 180.0

    for s in scenes:
        s["startFrame"] = int(round(s["start"] * fps))
        s["durFrame"] = int(round(s["dur"] * fps))
    for b in beats_out:
        b["startFrame"] = int(round(b["start"] * fps))
        b["durFrame"] = int(round(b["dur"] * fps))

    return {
        "fps": fps, "width": 1280, "height": 720,
        "total": round(total, 3),
        "totalFrames": int(round(total * fps)),
        "scenes": scenes, "beats": beats_out,
    }


def write_srt(timeline: dict) -> None:
    def stamp(sec: float) -> str:
        ms = int(round(sec * 1000))
        h, ms = divmod(ms, 3600000)
        m, ms = divmod(ms, 60000)
        s, ms = divmod(ms, 1000)
        return f"{h:02d}:{m:02d}:{s:02d},{ms:03d}"

    def wrap(text: str, width: int = 46):
        words, lines, cur = text.split(), [], ""
        for w in words:
            if len(cur) + len(w) + 1 > width and cur:
                lines.append(cur)
                cur = w
            else:
                cur = (cur + " " + w).strip()
        if cur:
            lines.append(cur)
        return lines

    out = []
    for i, b in enumerate(timeline["beats"], 1):
        start = b["start"] - 0.05
        end = min(b["start"] + b["dur"] + 0.45, b["start"] + b["dur"] + 0.5)
        out.append(str(i))
        out.append(f"{stamp(start)} --> {stamp(end)}")
        out.append("\n".join(wrap(b["text"])))
        out.append("")
    (ROOT / "out" / "la-creacion.srt").write_text("\n".join(out), encoding="utf-8")


# ---------------------------------------------------------------------------
# Música y efectos
# ---------------------------------------------------------------------------
NOTE = {"D2": 73.42, "G2": 98.0, "A2": 110.0, "D3": 146.83, "F#3": 185.0,
        "G3": 196.0, "A3": 220.0, "B3": 246.94, "D4": 293.66, "E4": 329.63,
        "F#4": 369.99, "G4": 392.0, "A4": 440.0, "B4": 493.88,
        "D5": 587.33, "A5": 880.0}
CHORDS = [
    ["D3", "F#3", "A3", "D4"],   # Re mayor
    ["A2", "A3", "D4", "F#4"],   # La mayor
    ["B3", "D4", "F#4", "B4"],   # Si menor
    ["G3", "B3", "D4", "G4"],    # Sol mayor
]


def adsr(n: int, a: float, r: float) -> np.ndarray:
    e = np.ones(n, dtype=np.float32)
    na, nr = int(a * SR), int(r * SR)
    na, nr = min(na, n), min(nr, n)
    if na > 0:
        e[:na] = np.linspace(0, 1, na, dtype=np.float32) ** 1.5
    if nr > 0:
        e[-nr:] *= np.linspace(1, 0, nr, dtype=np.float32) ** 1.4
    return e


def make_music(total: float) -> np.ndarray:
    n = int((total + 3) * SR)
    t = np.arange(n, dtype=np.float32) / SR
    music = np.zeros((n, 2), dtype=np.float32)

    seg = 8.0
    k = 0
    start = 0.0
    while start < total:
        chord = CHORDS[k % len(CHORDS)]
        length = min(seg + 2.0, n / SR - start)
        if length <= 0.2:
            break
        ns = int(length * SR)
        i0 = int(start * SR)
        env = adsr(ns, 2.2, 2.6)
        for j, name in enumerate(chord):
            f = NOTE[name]
            det = 1.0 + (j - 1.5) * 0.0012
            phase = (t[i0:i0 + ns] * f * det) % 1.0
            wave = (np.sin(2 * np.pi * phase)
                    + 0.32 * np.sin(4 * np.pi * phase)
                    + 0.10 * np.sin(6 * np.pi * phase)).astype(np.float32)
            lfo = (0.85 + 0.15 * np.sin(2 * np.pi * 0.05 * t[i0:i0 + ns] + j)).astype(np.float32)
            amp = 0.55 / (1 + j * 0.35)
            pan = 0.5 + (j - 1.5) * 0.14
            music[i0:i0 + ns, 0] += wave * env * lfo * amp * (1 - pan)
            music[i0:i0 + ns, 1] += wave * env * lfo * amp * pan
        start += seg
        k += 1

    # drone grave
    drone = (0.055 * np.sin(2 * np.pi * NOTE["D2"] * t)
             * (0.6 + 0.4 * np.sin(2 * np.pi * 0.017 * t))).astype(np.float32)
    music[:, 0] += drone
    music[:, 1] += drone

    # campanitas lejanas (pentatónica de Re)
    rng = np.random.default_rng(7)
    penta = [NOTE["D5"], NOTE["A4"], NOTE["B4"], NOTE["F#4"], NOTE["D4"]]
    when = 3.0
    while when < total - 1:
        f = float(rng.choice(penta))
        dur = 3.0
        i0 = int(when * SR)
        nn = min(int(dur * SR), n - i0)
        tt = t[:nn]
        bell = (np.sin(2 * np.pi * f * tt) + 0.3 * np.sin(2 * np.pi * f * 2.01 * tt)) \
            * np.exp(-tt * 2.2) * 0.035
        pan = float(rng.uniform(0.2, 0.8))
        music[i0:i0 + nn, 0] += bell * (1 - pan)
        music[i0:i0 + nn, 1] += bell * pan
        when += float(rng.uniform(2.6, 4.4))

    music = reverb(music, gains=(0.20, 0.14), delays=(0.37, 0.61))
    rms = float(np.sqrt(np.mean(music ** 2) + 1e-12))
    music *= 0.045 / rms
    return music


def chime(f: float, dur: float = 2.4) -> np.ndarray:
    n = int(dur * SR)
    tt = np.arange(n, dtype=np.float32) / SR
    x = (np.sin(2 * np.pi * f * tt) + 0.4 * np.sin(2 * np.pi * f * 2.0 * tt)
         + 0.18 * np.sin(2 * np.pi * f * 3.01 * tt)) * np.exp(-tt * 2.0)
    return (x * 0.5).astype(np.float32)


def boom(dur: float = 1.6) -> np.ndarray:
    n = int(dur * SR)
    tt = np.arange(n, dtype=np.float32) / SR
    f = 90 * np.exp(-tt * 2.2) + 38
    x = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-tt * 2.6)
    noise = np.random.default_rng(3).normal(0, 1, n).astype(np.float32)
    noise = np.convolve(noise, np.ones(120, dtype=np.float32) / 120, mode="same")
    x = x * 0.8 + noise * np.exp(-tt * 8) * 0.5
    return (x * 0.6).astype(np.float32)


def sparkle(f0: float = 1174.66, count: int = 7, step: float = 0.075) -> np.ndarray:
    n = int((count * step + 2.8) * SR)
    out = np.zeros(n, dtype=np.float32)
    scale = [1, 9 / 8, 5 / 4, 3 / 2, 5 / 3, 2, 9 / 4]
    for i in range(count):
        c = chime(f0 * scale[i % len(scale)], 2.6)
        i0 = int(i * step * SR)
        out[i0:i0 + len(c)] += c * (0.16 / (1 + i * 0.18))
    return out


def whoosh(dur: float = 1.4) -> np.ndarray:
    n = int(dur * SR)
    tt = np.arange(n, dtype=np.float32) / SR
    noise = np.random.default_rng(11).normal(0, 1, n).astype(np.float32)
    noise = np.convolve(noise, np.ones(24, dtype=np.float32) / 24, mode="same")
    env = np.sin(np.pi * np.clip(tt / dur, 0, 1)) ** 2
    return (noise * env * 0.10).astype(np.float32)


def riser(dur: float = 2.0) -> np.ndarray:
    n = int(dur * SR)
    tt = np.arange(n, dtype=np.float32) / SR
    f = 180 * (2 ** (tt / dur * 2.2))
    x = np.sin(2 * np.pi * np.cumsum(f) / SR) * (tt / dur) ** 2
    return (x * 0.10).astype(np.float32)


def add_at(dst: np.ndarray, clip: np.ndarray, sec: float, pan: float = 0.5, gain: float = 1.0):
    i0 = int(sec * SR)
    if i0 < 0 or i0 >= len(dst):
        return
    nn = min(len(clip), len(dst) - i0)
    dst[i0:i0 + nn, 0] += clip[:nn] * gain * (1 - pan)
    dst[i0:i0 + nn, 1] += clip[:nn] * gain * pan


def make_sfx(timeline: dict) -> np.ndarray:
    total = timeline["total"]
    out = np.zeros((int((total + 2) * SR), 2), dtype=np.float32)
    beats = {b["id"]: b for b in timeline["beats"]}
    scenes = {s["id"]: s for s in timeline["scenes"]}

    def at(bid, fn, lead=0.0, pan=0.5, gain=1.0):
        if bid in beats:
            add_at(out, fn(), beats[bid]["start"] + lead, pan, gain)

    at("b04", lambda: riser(2.2), lead=-1.6, gain=1.0)
    at("b04", lambda: boom(), gain=1.0)
    at("b04", sparkle, lead=0.15, gain=0.9)
    at("b09", lambda: boom(1.2), gain=0.7)
    at("b09", lambda: whoosh(1.6), lead=0.2, gain=0.6)
    at("b11", lambda: sparkle(880.0, 6, 0.07), gain=0.5)
    at("b13", lambda: sparkle(1318.5, 8, 0.06), gain=0.55)
    at("b15", lambda: whoosh(1.6), gain=0.55)
    at("b17", lambda: chime(587.33), gain=0.35)
    at("b20", lambda: riser(2.0), lead=-1.2, gain=0.8)
    at("b21", lambda: chime(783.99), gain=0.5)
    at("b24", lambda: sparkle(1046.5, 5, 0.09), gain=0.5)

    for sid, s in scenes.items():
        if sid in ("titulo",):
            continue
        add_at(out, whoosh(1.1), s["start"] + 0.05, 0.5, 0.22)
    return out


# ---------------------------------------------------------------------------
def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--force", action="store_true")
    ap.add_argument("--rate", default="-2%")
    ap.add_argument("--fps", type=int, default=30)
    args = ap.parse_args()

    print("1/5  Generando voces...")
    durations = {}
    for bid, sid, who, text in GUION:
        synth_beat(bid, who, text, args.rate, args.force)
        x = decode(BEATS / f"{bid}.mp3")
        durations[bid] = len(x) / SR
        print(f"     {bid} {durations[bid]:5.2f}s")

    print("2/5  Armando timeline...")
    timeline = build_timeline(durations, args.fps)
    (ROOT / "src" / "creacion").mkdir(parents=True, exist_ok=True)
    (ROOT / "src" / "creacion" / "timeline.json").write_text(
        json.dumps(timeline, ensure_ascii=False, indent=2), encoding="utf-8")

    print(f"     duración total: {timeline['total']:.1f}s "
          f"({timeline['totalFrames']} frames @ {args.fps}fps)")

    print("3/5  Narración...")
    n = int((timeline["total"] + 2) * SR)
    nar = np.zeros(n, dtype=np.float32)
    for bid, _, who, _ in GUION:
        b = next(x for x in timeline["beats"] if x["id"] == bid)
        x = load_voice(bid, who)
        i0 = int(b["start"] * SR)
        nn = min(len(x), n - i0)
        nar[i0:i0 + nn] += x[:nn]
    nar = nar / max(float(np.max(np.abs(nar))), 1e-6) * 0.88

    print("4/5  Música y efectos...")
    music = make_music(timeline["total"])
    sfx = make_sfx(timeline)

    nn = min(n, len(music), len(sfx))
    voice_stereo = np.stack([nar[:nn], nar[:nn]], axis=1)
    mix = voice_stereo + music[:nn] + sfx[:nn] * 0.85
    mix = mix / max(float(np.max(np.abs(mix))), 1e-6) * 0.95

    def save(path: Path, data: np.ndarray):
        raw = (np.clip(data, -1, 1) * 32767).astype(np.int16).tobytes()
        subprocess.run(["ffmpeg", "-y", "-v", "error", "-f", "s16le", "-ar", str(SR),
                        "-ac", str(data.shape[1] if data.ndim > 1 else 1),
                        "-i", "-", str(path)], input=raw, check=True)

    out = ROOT / "out"
    out.mkdir(exist_ok=True)
    save(out / "voz.wav", voice_stereo)
    save(out / "musica.wav", np.stack([music[:nn, 0], music[:nn, 1]], axis=1))
    save(out / "master_raw.wav", mix)

    print("5/5  Masterizando...")
    subprocess.run([
        "ffmpeg", "-y", "-v", "error", "-i", str(out / "master_raw.wav"),
        "-af", "loudnorm=I=-16:TP=-1.5:LRA=11",
        "-ar", "48000", str(out / "master.wav")
    ], check=True)
    (out / "master_raw.wav").unlink(missing_ok=True)

    write_srt(timeline)
    print(f"LISTO -> out/master.wav  ({timeline['total']:.1f}s)")


if __name__ == "__main__":
    main()
