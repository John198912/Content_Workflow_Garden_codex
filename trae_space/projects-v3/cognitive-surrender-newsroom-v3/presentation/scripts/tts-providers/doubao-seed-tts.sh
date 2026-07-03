# ────────────────────────────────────────────────────────────────────
# Doubao Seed TTS provider — Volcengine Ark Agent Plan speech model.
#
# Reference: Ark "接入语音模型" docs.
#
# Defaults:
#   Endpoint:    https://openspeech.bytedance.com/api/v3/tts/unidirectional
#   Resource ID: seed-tts-2.0
#   Voice:       zh_female_vv_uranus_bigtts
#
# Env:
#   DOUBAO_TTS_API_KEY=...      preferred Seed Speech / Doubao Voice API key
#   VOLCENGINE_TTS_API_KEY=...  accepted alias
#   BYTEPLUS_SEED_SPEECH_API_KEY=... accepted alias
#   DOUBAO_TTS_APP_ID=...       legacy console App ID
#   DOUBAO_TTS_ACCESS_KEY=...   legacy console Access Token
# ────────────────────────────────────────────────────────────────────

tts_check() {
  if ! command -v curl >/dev/null; then
    echo "✗ curl not found in PATH." >&2
    return 1
  fi
  if ! command -v jq >/dev/null; then
    echo "✗ jq is required to build the request payload safely." >&2
    return 1
  fi
  if [[ -z "${DOUBAO_TTS_API_KEY:-${VOLCENGINE_TTS_API_KEY:-${BYTEPLUS_SEED_SPEECH_API_KEY:-}}}" ]] \
    && { [[ -z "${DOUBAO_TTS_APP_ID:-${VOLCENGINE_TTS_APPID:-}}" ]] || [[ -z "${DOUBAO_TTS_ACCESS_KEY:-${VOLCENGINE_TTS_TOKEN:-}}" ]]; }; then
    echo "✗ Set DOUBAO_TTS_API_KEY (new console) or DOUBAO_TTS_APP_ID + DOUBAO_TTS_ACCESS_KEY (legacy console)." >&2
    return 1
  fi
}

tts_install_help() {
  cat <<'EOF' >&2
To use the Doubao Seed TTS provider:

  export DOUBAO_TTS_API_KEY=...  # Seed Speech / Doubao Voice API key
  # or put it in .env.local:
  # DOUBAO_TTS_API_KEY=...

Legacy console auth is also supported:
  export DOUBAO_TTS_APP_ID=...
  export DOUBAO_TTS_ACCESS_KEY=...

Optional overrides:
  export DOUBAO_TTS_URL=https://openspeech.bytedance.com/api/v3/tts/unidirectional
  export DOUBAO_TTS_RESOURCE_ID=seed-tts-2.0
  export PRESENTATION_TTS_VOICE=zh_female_vv_uranus_bigtts

Then run:

  PRESENTATION_TTS=doubao-seed-tts npm run synthesize-audio
EOF
}

tts_synthesize() {
  local text="$1"
  local out="$2"
  local voice="${3:-zh_female_vv_uranus_bigtts}"

  local key="${DOUBAO_TTS_API_KEY:-${VOLCENGINE_TTS_API_KEY:-${BYTEPLUS_SEED_SPEECH_API_KEY:-}}}"
  local app_id="${DOUBAO_TTS_APP_ID:-${VOLCENGINE_TTS_APPID:-}}"
  local access_key="${DOUBAO_TTS_ACCESS_KEY:-${VOLCENGINE_TTS_TOKEN:-}}"
  local url="${DOUBAO_TTS_URL:-https://openspeech.bytedance.com/api/v3/tts/unidirectional}"
  local resource_id="${DOUBAO_TTS_RESOURCE_ID:-seed-tts-2.0}"
  local tmp
  tmp="$(mktemp "${out}.tmp.XXXXXX")"
  local audio_b64
  audio_b64="$(mktemp "${out}.b64.XXXXXX")"

  local payload
  payload=$(jq -n \
    --arg t "$text" \
    --arg v "$voice" \
    '{
      user: { uid: "web-video-presentation" },
      namespace: "BidirectionalTTS",
      req_params: {
        text: $t,
        speaker: $v,
        audio_params: {
          format: "mp3",
          sample_rate: 24000
        }
      }
    }')

  local code
  local headers=(-H "X-Api-Resource-Id: $resource_id" -H "Content-Type: application/json")
  if [[ -n "$key" ]]; then
    headers+=(-H "X-Api-Key: $key")
  else
    headers+=(-H "X-Api-App-Id: $app_id" -H "X-Api-Access-Key: $access_key")
  fi

  code=$(curl -sS -w "%{http_code}" -o "$tmp" -X POST "$url" \
    "${headers[@]}" \
    -d "$payload") || {
      rm -f "$tmp" "$audio_b64"
      return 1
    }

  if [[ "$code" -lt 200 || "$code" -ge 300 ]]; then
    echo "Doubao Seed TTS HTTP $code:" >&2
    cat "$tmp" >&2
    echo >&2
    rm -f "$tmp" "$audio_b64"
    return 1
  fi

  if jq -r 'select(.data != null and .data != "") | .data' "$tmp" > "$audio_b64" 2>/dev/null; then
    if [[ -s "$audio_b64" ]]; then
      python3 - "$audio_b64" "$out" <<'PY'
import base64
import sys

src, dst = sys.argv[1], sys.argv[2]
with open(src, "rb") as f:
    encoded = b"".join(line.strip() for line in f)
with open(dst, "wb") as f:
    f.write(base64.b64decode(encoded))
PY
      rm -f "$tmp" "$audio_b64"
      return 0
    fi
  fi

  echo "Doubao Seed TTS returned no audio data:" >&2
  cat "$tmp" >&2
  echo >&2
  rm -f "$tmp" "$audio_b64"
  return 1
}
