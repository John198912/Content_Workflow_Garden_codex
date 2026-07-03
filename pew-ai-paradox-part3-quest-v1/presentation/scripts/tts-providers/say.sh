# ────────────────────────────────────────────────────────────────────
# macOS say provider — uses the built-in `say` command + ffmpeg.
#
# Strengths: no API key needed, works offline, instant.
# Weaknesses: robotic voice quality compared to cloud TTS.
# ────────────────────────────────────────────────────────────────────

tts_check() {
  if ! command -v say >/dev/null; then
    echo "✗ macOS say not found." >&2
    return 1
  fi
  if ! command -v ffmpeg >/dev/null; then
    echo "✗ ffmpeg not found (needed for AIFF→MP3 conversion)." >&2
    return 1
  fi
}

tts_install_help() {
  cat <<'EOF' >&2
macOS say is built-in. Just install ffmpeg:
  brew install ffmpeg
EOF
}

tts_synthesize() {
  local text="$1"
  local out="$2"
  local voice="${3:-Tingting}"

  local tmp_aiff="${out%.mp3}.aiff"
  say -v "$voice" -o "$tmp_aiff" "$text" 2>/dev/null
  ffmpeg -y -i "$tmp_aiff" -ac 1 -ar 24000 -b:a 64k "$out" >/dev/null 2>&1
  rm -f "$tmp_aiff"
}
