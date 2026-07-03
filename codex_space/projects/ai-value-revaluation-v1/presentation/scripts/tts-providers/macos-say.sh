# macOS offline TTS provider.
# Uses system `say` to create AIFF, then ffmpeg to convert to mp3.

tts_check() {
  command -v say >/dev/null || {
    echo "✗ macOS say not found." >&2
    return 1
  }
  command -v ffmpeg >/dev/null || {
    echo "✗ ffmpeg not found." >&2
    return 1
  }
}

tts_install_help() {
  cat <<'EOF' >&2
macOS say provider requires:
  • say     bundled with macOS
  • ffmpeg  brew install ffmpeg
EOF
}

tts_synthesize() {
  local text="$1"
  local out="$2"
  local voice="${3:-}"
  [[ -z "$voice" ]] && voice="Tingting"

  local tmp
  tmp="$(mktemp "${TMPDIR:-/tmp}/presentation-say.XXXXXX.aiff")"
  say -v "$voice" -r 210 -o "$tmp" -- "$text" </dev/null || {
    rm -f "$tmp"
    return 1
  }
  ffmpeg -nostdin -y -i "$tmp" -codec:a libmp3lame -qscale:a 2 "$out" >/dev/null 2>&1
  local ok=$?
  rm -f "$tmp"
  return "$ok"
}
