#!/usr/bin/env python3
"""Synthesize audio segments using mmx-cli. Drop-in replacement for synthesize-audio.sh."""
import json
import os
import subprocess
import sys
import time
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
SEGMENTS_FILE = ROOT / "audio-segments.json"
OUT_DIR = ROOT / "public" / "audio"

FORCE = "--force" in sys.argv

if not SEGMENTS_FILE.exists():
    print(f"✗ {SEGMENTS_FILE} not found. Run: npm run extract-narrations")
    sys.exit(1)

segments = json.loads(SEGMENTS_FILE.read_text())
total = len(segments)
synthesized = 0
skipped = 0
failed = 0

for i, seg in enumerate(segments, 1):
    chapter = seg["chapter"]
    step = seg["step"]
    text = seg["text"]
    out = OUT_DIR / chapter / f"{step}.mp3"

    if out.exists() and not FORCE:
        skipped += 1
        print(f"[{i:3d}/{total}] {chapter}/{step}.mp3        skip (exists)")
        continue

    out.parent.mkdir(parents=True, exist_ok=True)
    start = time.time()

    # Escape special characters in text for shell
    # mmx speech synthesize --text "..." --out "..."
    result = subprocess.run(
        ["mmx", "speech", "synthesize", "--text", text, "--out", str(out)],
        capture_output=True,
        text=True,
        timeout=120,
    )

    elapsed = time.time() - start
    if result.returncode == 0:
        synthesized += 1
        print(f"[{i:3d}/{total}] {chapter}/{step}.mp3        ✓ {elapsed:.0f}s")
        time.sleep(2)  # avoid RPM rate limit
    else:
        failed += 1
        err = result.stderr.strip() or result.stdout.strip()
        print(f"[{i:3d}/{total}] {chapter}/{step}.mp3        ✗ FAILED: {err[:120]}")
        time.sleep(3)  # back off on failure

print()
print(f"✓ done — synthesized {synthesized}, skipped {skipped}, failed {failed}")
sys.exit(2 if failed > 0 else 0)
