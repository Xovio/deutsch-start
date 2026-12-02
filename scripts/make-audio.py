"""Pre-generate pronunciation audio with Piper (local, offline) – research recommendation 17.

Writes public/audio/<content-id>.<speaker>.mp3 and src/content/audio.json.
Only missing or changed texts are synthesised; files no longer needed are deleted.

Setup (once, outside the repo):
    py -3.14 -m venv piper-venv
    piper-venv/Scripts/python -m pip install piper-tts soundfile
    piper-venv/Scripts/python -m piper.download_voices --download-dir voices de_DE-thorsten-medium de_DE-kerstin-medium
Run (from the repo root):
    piper-venv/Scripts/python -I scripts/make-audio.py --voices <path to voices>

Voices: only voices whose whole training chain is free (see docs/features/sprachausgabe/README.md).
"""

import argparse
import glob
import json
import os
import re
import sys

import numpy as np
import soundfile as sf
from piper import PiperVoice, SynthesisConfig

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
CONTENT = os.path.join(ROOT, "src", "content")
AUDIO_DIR = os.path.join(ROOT, "public", "audio")
MANIFEST = os.path.join(CONTENT, "audio.json")

SPEAKERS = {
    "thorsten": {
        "model": "de_DE-thorsten-medium.onnx",
        "meta": {
            "name": "Thorsten (Piper)",
            "license": "CC0-1.0",
            "by": "Thorsten Müller, Thorsten-Voice",
            "source": "https://github.com/thorstenMueller/Thorsten-Voice",
            "synthetic": True,
        },
    },
    "kerstin": {
        "model": "de_DE-kerstin-medium.onnx",
        "meta": {
            "name": "Kerstin (Piper)",
            "license": "CC0-1.0; base model Hi-Fi TTS: CC-BY-4.0",
            "by": "OHF-Voice voice-datasets; Hi-Fi TTS (Bakhturina et al., NVIDIA), reader Cori Samuel (LibriVox)",
            "source": "https://github.com/OHF-Voice/voice-datasets",
            "synthetic": True,
        },
    },
}

LENGTH_SCALE = 1.1  # a little slower than default – learners
TARGET_RMS_DB = -20.0
PEAK_DB = -1.0


def clean(t: str) -> str:
    """Same as clean() in src/speech.ts."""
    return re.sub(r"\s+", " ", t.replace("…", "")).strip()


def load(name):
    with open(os.path.join(CONTENT, name), encoding="utf8") as f:
        return json.load(f)


def collect():
    """German text → content id used for the file name (first occurrence wins)."""
    texts = {}

    def add(text, cid):
        key = clean(text)
        if key and key not in texts:
            texts[key] = cid

    files = sorted(glob.glob(os.path.join(CONTENT, "m*.json")), key=lambda p: int(re.sub(r"\D", "", os.path.basename(p))))
    for path in files:
        m = load(os.path.basename(path))
        for lesson in m["lessons"]:
            for it in lesson["items"]:
                add(it["de"], it["id"])
            for i, line in enumerate((lesson.get("dialog") or {}).get("lines", [])):
                add(line["de"], f"{lesson['id']}-d{i + 1}")
            add(lesson["canDo"]["de"], lesson["canDo"]["id"])
            add(lesson["mission"]["de"], lesson["mission"]["id"])
    for s in load("help.json")["sections"]:
        for p in s["phrases"]:
            add(p["de"], p["id"])
    for g in load("dtz.json")["phraseGroups"]:
        for p in g["phrases"]:
            add(p["de"], p["id"])
    for letter in load("letters.json")["letters"]:
        for part in letter["parts"]:
            for i, w in enumerate(part.get("words", [])):
                add(w["de"], f"{letter['id']}-{part['id']}-w{i + 1}")
        for i, p in enumerate(letter.get("phrases", [])):
            add(p["de"], f"{letter['id']}-p{i + 1}")
    return texts


def slug(cid: str) -> str:
    return re.sub(r"[^\w-]", "-", cid)


def process(audio: np.ndarray, rate: int) -> np.ndarray:
    """Trim silence (keep 60 ms), normalise loudness (RMS) with a peak limit."""
    a = audio.astype(np.float32)
    thr = 10 ** (-45 / 20) * max(np.abs(a).max(), 1e-6)
    idx = np.where(np.abs(a) > thr)[0]
    if len(idx):
        pad = int(0.06 * rate)
        a = a[max(0, idx[0] - pad) : idx[-1] + pad]
    rms = np.sqrt(np.mean(a**2)) or 1e-6
    gain = 10 ** (TARGET_RMS_DB / 20) / rms
    peak = np.abs(a).max() * gain
    if peak > 10 ** (PEAK_DB / 20):
        gain *= 10 ** (PEAK_DB / 20) / peak
    return a * gain


def synth(voice: PiperVoice, text: str) -> tuple[np.ndarray, int]:
    cfg = SynthesisConfig(length_scale=LENGTH_SCALE)
    chunks = list(voice.synthesize(text, syn_config=cfg))
    rate = chunks[0].sample_rate
    gap = np.zeros(int(0.25 * rate), dtype=np.float32)
    parts = []
    for i, c in enumerate(chunks):
        if i:
            parts.append(gap)
        parts.append(c.audio_float_array)
    return np.concatenate(parts), rate


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--voices", required=True, help="folder with the .onnx voice files")
    ap.add_argument("--limit", type=int, default=0, help="only the first N texts (for a test)")
    args = ap.parse_args()

    texts = collect()
    if args.limit:
        texts = dict(list(texts.items())[: args.limit])
    old = {"speakers": {}, "clips": {}}
    if os.path.exists(MANIFEST):
        with open(MANIFEST, encoding="utf8") as f:
            old = json.load(f)
    os.makedirs(AUDIO_DIR, exist_ok=True)

    voices = {sid: PiperVoice.load(os.path.join(args.voices, s["model"])) for sid, s in SPEAKERS.items()}
    clips, done, made = {}, 0, 0
    for text, cid in texts.items():
        entry = []
        for sid, voice in voices.items():
            name = f"{slug(cid)}.{sid}.mp3"
            path = os.path.join(AUDIO_DIR, name)
            unchanged = any(c["file"] == name for c in old["clips"].get(text, []))
            if not (unchanged and os.path.exists(path)):
                audio, rate = synth(voice, text)
                sf.write(path, process(audio, rate), rate, format="MP3", subtype="MPEG_LAYER_III", compression_level=0.6)
                made += 1
            entry.append({"file": name, "speaker": sid})
        clips[text] = entry
        done += 1
        if done % 50 == 0:
            print(f"{done}/{len(texts)}", file=sys.stderr)

    keep = {c["file"] for e in clips.values() for c in e}
    removed = 0
    for f in os.listdir(AUDIO_DIR):
        if f not in keep:
            os.remove(os.path.join(AUDIO_DIR, f))
            removed += 1
    manifest = {"speakers": {sid: s["meta"] for sid, s in SPEAKERS.items()}, "clips": clips}
    with open(MANIFEST, "w", encoding="utf8", newline="\n") as f:
        json.dump(manifest, f, ensure_ascii=False, indent=1)
        f.write("\n")
    total = sum(os.path.getsize(os.path.join(AUDIO_DIR, f)) for f in keep)
    print(f"{len(clips)} texts, {len(keep)} files ({total / 1e6:.1f} MB), {made} new, {removed} removed")


if __name__ == "__main__":
    main()
