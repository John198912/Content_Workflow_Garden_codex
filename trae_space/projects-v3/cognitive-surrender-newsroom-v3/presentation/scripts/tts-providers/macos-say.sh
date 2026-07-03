# ────────────────────────────────────────────────────────────────────
# macOS offline TTS provider — uses `say` + ffmpeg.
#
# This is a local fallback for finishing a recordable video when cloud TTS
# credentials are unavailable. It does not match cloud voices such as
# MiniMax `male-qn-jingying-jingpin`.
#
# Env:
#   MACOS_SAY_VOICE=Tingting   optional
#   MACOS_SAY_RATE=185         optional words/minute-ish; `say` decides
# ────────────────────────────────────────────────────────────────────

tts_check() {
  if ! command -v say >/dev/null; then
    echo "✗ macOS say not found in PATH." >&2
    return 1
  fi
  if ! command -v ffmpeg >/dev/null; then
    echo "✗ ffmpeg not found in PATH." >&2
    return 1
  fi
}

tts_install_help() {
  cat <<'EOF' >&2
This fallback provider requires macOS `say` and ffmpeg.

Install ffmpeg if missing:
  brew install ffmpeg

Usage:
  PRESENTATION_TTS=macos-say npm run synthesize-audio
  MACOS_SAY_VOICE=Tingting MACOS_SAY_RATE=185 PRESENTATION_TTS=macos-say npm run synthesize-audio
EOF
}

tts_synthesize() {
  local text="$1"
  local out="$2"
  local voice="${3:-${MACOS_SAY_VOICE:-Tingting}}"
  local rate="${MACOS_SAY_RATE:-185}"
  local tmp
  tmp="$(mktemp "${out}.tmp.XXXXXX.aiff")"

  say -v "$voice" -r "$rate" -o "$tmp" -- "$text"
  ffmpeg -y -loglevel error -i "$tmp" -codec:a libmp3lame -qscale:a 3 "$out"
  rm -f "$tmp"
}
