# TTS Notes

## 当前主方案

本项目默认使用豆包 Seed TTS 2.0 配音：

```bash
DOUBAO_TTS_API_KEY=... npm run synthesize-audio
```

默认配置：

- Provider：`doubao-seed-tts`
- Endpoint：`https://openspeech.bytedance.com/api/v3/tts/unidirectional`
- Resource ID：`seed-tts-2.0`
- Voice：`zh_female_vv_uranus_bigtts`

该 provider 会发送 `X-Api-Key` 和 `X-Api-Resource-Id: seed-tts-2.0`，从返回 JSON 分片中解码 base64 音频，并把每个 narration step 合成为 `public/audio/<chapter>/<step>.mp3`。

注意：这里需要 Seed Speech / 豆包语音控制台的 API Key。火山方舟
OpenAI-compatible 模型 key 可以调用 Agent Plan 文本模型，但语音接口会返回
`Invalid X-Api-Key`。旧版语音控制台也可用：

```bash
DOUBAO_TTS_APP_ID=... DOUBAO_TTS_ACCESS_KEY=... npm run synthesize-audio
```

## 本地兜底路径

项目内已提供 `macos-say` provider 作为本地离线 fallback：

```bash
PRESENTATION_TTS=macos-say npm run synthesize-audio
```

它会使用 macOS `say` 的中文普通话音色 `Tingting` 生成 `public/audio/<chapter>/<step>.mp3`。这版可用于 `?auto=1` 自动录屏，但音色不等同于 MiniMax 男声。
