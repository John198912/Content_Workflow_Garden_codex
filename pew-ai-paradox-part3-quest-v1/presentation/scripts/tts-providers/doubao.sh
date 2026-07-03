# ────────────────────────────────────────────────────────────────────
# 豆包 (Doubao) TTS provider — ByteDance seed-tts-2.0 via OpenSpeech API.
#
# Docs:    https://console.volcengine.com/ark (方舟控制台)
#          https://www.volcengine.com/docs/82379/2516286
# Env:     DOUBAO_API_KEY=ark-...     required (方舟 API Key)
#          DOUBAO_TTS_ENDPOINT        optional (default: Agent Plan endpoint)
#          DOUBAO_TTS_MODEL           optional (default: seed-tts-2.0)
# Voices:  zh_female_vv_uranus_bigtts       (VV · 女声 · 默认)
#          zh_female_shuangkuaisisi_moon_bigtts   (爽快思思)
#          zh_male_wennuanahu_moon_bigtts         (温暖阿虎)
#          zh_female_wanwanxiaohe_moon_bigtts     (弯弯小何)
#          zh_male_jingqiangkanye_moon_bigtts     (精强侃爷)
#
# 注意: 方舟 TTS 使用 OpenSpeech 独立 API (openspeech.bytedance.com),
#       不是 ark.cn-beijing.volces.com 的 OpenAI 兼容接口。
#       Agent Plan 用户 URL 含 /plan/ 路径。
# ────────────────────────────────────────────────────────────────────

tts_check() {
  if ! command -v curl >/dev/null; then
    echo "✗ curl not found in PATH." >&2
    return 1
  fi
  if ! command -v jq >/dev/null; then
    echo "✗ jq is required to parse the streaming JSON response." >&2
    return 1
  fi
  if ! command -v base64 >/dev/null; then
    echo "✗ base64 is required to decode audio chunks." >&2
    return 1
  fi
  if [[ -z "${DOUBAO_API_KEY:-}" ]]; then
    echo "✗ DOUBAO_API_KEY is not set." >&2
    return 1
  fi
}

tts_install_help() {
  cat <<'EOF' >&2
To use the Doubao (豆包) provider:

  Set your key:    export DOUBAO_API_KEY=ark-...
                   (get one at 方舟控制台 > 开通管理)

  Optional env vars:
    DOUBAO_TTS_ENDPOINT   — custom endpoint URL
                            (default: Agent Plan endpoint)
    DOUBAO_TTS_MODEL      — resource ID (default: seed-tts-2.0)

  Usage:
    PRESENTATION_TTS=doubao npm run synthesize-audio
    PRESENTATION_TTS=doubao PRESENTATION_TTS_VOICE=zh_female_vv_uranus_bigtts \
      npm run synthesize-audio

  Docs: https://www.volcengine.com/docs/82379/2516286
EOF
}

tts_synthesize() {
  local text="$1"
  local out="$2"
  local voice="${3:-}"
  [[ -z "$voice" ]] && voice="zh_female_vv_uranus_bigtts"

  # Agent Plan endpoint (default); override with DOUBAO_TTS_ENDPOINT
  local endpoint="${DOUBAO_TTS_ENDPOINT:-https://openspeech.bytedance.com/api/v3/plan/tts/unidirectional}"
  local resource="${DOUBAO_TTS_MODEL:-seed-tts-2.0}"

  local payload
  payload=$(jq -n \
    --arg t "$text" \
    --arg s "$voice" \
    '{
      req_params: {
        text: $t,
        speaker: $s,
        audio_params: {
          format: "mp3",
          sample_rate: 24000
        }
      }
    }')

  # OpenSpeech returns streaming JSON with base64 audio chunks.
  # We collect all chunks, decode, and concatenate into the output file.
  local response
  response=$(curl -fsS -N -X POST "$endpoint" \
    -H "X-Api-Key: $DOUBAO_API_KEY" \
    -H "X-Api-Resource-Id: $resource" \
    -H "X-Api-Request-Id: $(date +%s%N)" \
    -H "Content-Type: application/json" \
    -H "Connection: keep-alive" \
    -d "$payload" 2>/dev/null) || return 1

  # Parse streaming JSON: extract base64 audio data, decode, write to file.
  # Response may contain multiple JSON objects (one per line or chunked).
  # code 0 = audio data, code 20000000 = end marker (no data).
  local tmp_file
  tmp_file=$(mktemp -t doubao-tts.XXXXXX)

  # Handle both single-object and multi-line JSON responses
  echo "$response" | jq -c -r 'select(.code == 0 and .data != null) | .data' 2>/dev/null | while IFS= read -r chunk; do
    if [[ -n "$chunk" ]]; then
      echo "$chunk" | base64 -d >> "$tmp_file" 2>/dev/null
    fi
  done

  # Check if we got any audio data
  if [[ ! -s "$tmp_file" ]]; then
    rm -f "$tmp_file"
    return 1
  fi

  mv "$tmp_file" "$out"
}
