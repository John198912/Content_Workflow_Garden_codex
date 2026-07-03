#!/usr/bin/env bash
# ────────────────────────────────────────────────────────────────────
# synthesize-audio.sh — provider-agnostic TTS runner.
#
# Reads audio-segments.json (produced by extract-narrations.ts) and
# writes one mp3 per segment under public/audio/<chapter>/<N>.mp3.
#
# This file itself does NOT know how to call any TTS engine. It loads
# a provider adapter from tts-providers/<name>.sh which must expose:
#
#   tts_synthesize <text> <out_path> [<voice>]   (required)
#   tts_check                                    (optional)
#   tts_install_help                             (optional)
#
# See tts-providers/README.md for the full contract and copy-pasteable
# recipes for adding more providers (OpenAI / ElevenLabs / edge-tts /
# Azure / etc.).
#
# Choosing a provider:
#   PRESENTATION_TTS=<name>       env var  (default: minimax)
#   --provider=<name>             CLI flag (overrides env)
#
# Choosing a voice (provider decides what's valid):
#   PRESENTATION_TTS_VOICE=<id>   env var
#   --voice=<id>                  CLI flag (overrides env)
#
# Other flags:
#   --force                       re-synthesize even if mp3 exists
#
# Behavior:
#   • Serial calls (TTS APIs commonly rate-limit parallel requests).
#   • Skips segments whose mp3 already exists — rerun safely after a
#     partial failure. Pass --force to re-synthesize all.
#   • Prints progress per segment with elapsed time.
#
# Examples:
#   npm run synthesize-audio
#   npm run synthesize-audio -- --force
#   PRESENTATION_TTS=openai npm run synthesize-audio
#   npm run synthesize-audio -- --provider=elevenlabs --voice=Rachel
# ────────────────────────────────────────────────────────────────────
set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
ROOT="$(cd "$SCRIPT_DIR/.." && pwd)"
SEGMENTS="$ROOT/audio-segments.json"
OUT_DIR="$ROOT/public/audio"
PROVIDERS_DIR="$SCRIPT_DIR/tts-providers"

PROVIDER="${PRESENTATION_TTS:-minimax}"
VOICE="${PRESENTATION_TTS_VOICE:-}"
FORCE=false

for arg in "$@"; do
  case "$arg" in
    --force)         FORCE=true ;;
    --voice=*)       VOICE="${arg#--voice=}" ;;
    --provider=*)    PROVIDER="${arg#--provider=}" ;;
    -h|--help)
      sed -n '2,46p' "${BASH_SOURCE[0]}" | sed 's/^# \{0,1\}//'
      exit 0
      ;;
    *) echo "✗ unknown arg: $arg" >&2; exit 1 ;;
  esac
done

PROVIDER_FILE="$PROVIDERS_DIR/$PROVIDER.sh"

# ── Pre-flight ────────────────────────────────────────────────────────
if [[ ! -f "$SEGMENTS" ]]; then
  echo "✗ $SEGMENTS not found. Run: npm run extract-narrations" >&2
  exit 1
fi
if ! command -v node >/dev/null; then
  echo "✗ node is required to read audio-segments.json" >&2
  exit 1
fi

SEGMENT_ROWS="$(mktemp "${TMPDIR:-/tmp}/audio-segments.XXXXXX")"
cleanup() {
  rm -f "$SEGMENT_ROWS"
}
trap cleanup EXIT

node - "$SEGMENTS" > "$SEGMENT_ROWS" <<'NODE'
const fs = require("fs");
const segments = JSON.parse(fs.readFileSync(process.argv[2], "utf8"));
if (!Array.isArray(segments)) {
  throw new Error("audio-segments.json must contain an array");
}
for (const [index, segment] of segments.entries()) {
  for (const key of ["chapter", "step", "text"]) {
    if (!(key in segment)) {
      throw new Error(`segment ${index + 1} is missing "${key}"`);
    }
  }
  if (segment.silent === true) {
    process.stdout.write(JSON.stringify({
      chapter: segment.chapter,
      step: segment.step,
      text: "",
      silent: true,
    }) + "\n");
    continue;
  }
  if (typeof segment.audio !== "string" || segment.audio.length === 0) {
    throw new Error(`segment ${index + 1} is missing "audio"`);
  }
  process.stdout.write(JSON.stringify({
    chapter: segment.chapter,
    step: segment.step,
    text: segment.text,
    silent: false,
  }) + "\n");
}
NODE

total=$(wc -l < "$SEGMENT_ROWS" | tr -d ' ')
needs_synthesis=false
if [[ "$FORCE" == true ]]; then
  needs_synthesis=true
else
  while IFS= read -r row; do
    silent=$(node -e 'const row = JSON.parse(process.argv[1]); process.stdout.write(row.silent ? "1" : "0");' "$row")
    if [[ "$silent" == "1" ]]; then
      continue
    fi
    chapter=$(node -e 'const row = JSON.parse(process.argv[1]); process.stdout.write(String(row.chapter));' "$row")
    step=$(node -e 'const row = JSON.parse(process.argv[1]); process.stdout.write(String(row.step));' "$row")
    if [[ ! -f "$OUT_DIR/$chapter/$step.mp3" ]]; then
      needs_synthesis=true
      break
    fi
  done < "$SEGMENT_ROWS"
fi

if [[ "$needs_synthesis" == true && ! -f "$PROVIDER_FILE" ]]; then
  echo "✗ TTS provider '$PROVIDER' not found at $PROVIDER_FILE" >&2
  echo >&2
  echo "  Available providers:" >&2
  for f in "$PROVIDERS_DIR"/*.sh; do
    [[ -f "$f" ]] || continue
    echo "    • $(basename "$f" .sh)" >&2
  done
  echo >&2
  echo "  To add your own, see $PROVIDERS_DIR/README.md" >&2
  exit 1
fi

if [[ "$needs_synthesis" == true ]]; then
  # shellcheck source=/dev/null
  source "$PROVIDER_FILE"

  if ! declare -F tts_synthesize >/dev/null; then
    echo "✗ provider '$PROVIDER' does not define tts_synthesize" >&2
    echo "  See $PROVIDERS_DIR/README.md for the contract." >&2
    exit 1
  fi

  if declare -F tts_check >/dev/null; then
    if ! tts_check; then
      echo >&2
      if declare -F tts_install_help >/dev/null; then
        tts_install_help
      fi
      exit 1
    fi
  fi
fi

# ── Main loop ─────────────────────────────────────────────────────────
i=0
synthesized=0
skipped=0
failed=0

while IFS= read -r row; do
  i=$((i + 1))
  silent=$(node -e 'const row = JSON.parse(process.argv[1]); process.stdout.write(row.silent ? "1" : "0");' "$row")
  chapter=$(node -e 'const row = JSON.parse(process.argv[1]); process.stdout.write(String(row.chapter));' "$row")
  step=$(node -e 'const row = JSON.parse(process.argv[1]); process.stdout.write(String(row.step));' "$row")
  text=$(node -e 'const row = JSON.parse(process.argv[1]); process.stdout.write(String(row.text));' "$row")
  out="$OUT_DIR/$chapter/$step.mp3"

  if [[ "$silent" == "1" ]]; then
    skipped=$((skipped + 1))
    printf "[%3d/%d] %-20s skip (silent)\n" "$i" "$total" "$chapter/$step"
    continue
  fi

  if [[ -f "$out" && "$FORCE" != true ]]; then
    skipped=$((skipped + 1))
    printf "[%3d/%d] %-20s skip (exists)\n" "$i" "$total" "$chapter/$step.mp3"
    continue
  fi

  mkdir -p "$(dirname "$out")"
  start=$(date +%s)
  if tts_synthesize "$text" "$out" "$VOICE"; then
    elapsed=$(( $(date +%s) - start ))
    synthesized=$((synthesized + 1))
    printf "[%3d/%d] %-20s ✓ %ss\n" "$i" "$total" "$chapter/$step.mp3" "$elapsed"
  else
    failed=$((failed + 1))
    printf "[%3d/%d] %-20s ✗ FAILED\n" "$i" "$total" "$chapter/$step.mp3" >&2
  fi
done < "$SEGMENT_ROWS"

echo
echo "✓ done (provider=$PROVIDER) — synthesized $synthesized, skipped $skipped, failed $failed"
[[ $failed -eq 0 ]] || exit 2
