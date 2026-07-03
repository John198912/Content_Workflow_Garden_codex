# Antigravity Space

Antigravity Space 是 Antigravity 端的视频实验空间。

**⚠️ 基于 codex_space 的 v3 工作流迁移适配版**。本空间用于在 Antigravity
环境中执行完整的 web-video-presentation-v3 工作流。

## Layout

- `.agents/skills/` contains the Antigravity-facing skills.
- `projects-v3/` contains projects created with the fused
  `web-video-presentation-v3` workflow.
- `.secrets/` contains local API keys and is intentionally ignored.

## V3 Projects

| 工作台 | 状态 | 说明 |
|---|---|---|
| `projects-v3/` | v3 融合版专用 | 使用 `web-video-presentation-v3` 创建的新项目全部放这里 |

## 启动某个项目

```bash
cd /Users/lizhenjiang/content_workflow_garden/antigravity_space/projects-v3/<project>/presentation
npm install
npm run dev        # 默认 http://localhost:5174
npm run build      # 生产构建
npm run extract-narrations   # 提取配音文本
npm run validate-chapters    # 校验章节注册 / step 覆盖 / narrations
npm run audit-rhythm         # 节奏审计
npm run synthesize-audio     # 合成音频（默认 MiniMax / male-qn-jingying-jingpin）
```

Recording modes:

- Manual: `http://127.0.0.1:5174/`
- Audio-assisted: `http://127.0.0.1:5174/?audio=1`
- Full auto: `http://127.0.0.1:5174/?auto=1`

## Create A New V3 Video

V3 is the fused workflow: v2 production features plus v3 Vizplainer design
system, consolidated themes, design QA, rhythm audit, and optional static MP4
export. Keep its outputs under `projects-v3/`.

```bash
cd /Users/lizhenjiang/content_workflow_garden/antigravity_space
bash .agents/skills/web-video-presentation-v3/scripts/scaffold.sh \
  projects-v3/new-video/presentation \
  --theme=viz-studio
```

List available themes:

```bash
bash .agents/skills/web-video-presentation-v3/scripts/scaffold.sh --list-themes
```

## Audio

MiniMax is the default TTS provider. The local API key is stored separately at:

```bash
/Users/lizhenjiang/content_workflow_garden/antigravity_space/.secrets/minimax.env
```

Load it before synthesizing audio:

```bash
cd /Users/lizhenjiang/content_workflow_garden/antigravity_space/projects-v3/<project>/presentation
set -a
source ../../../.secrets/minimax.env
set +a
npm run synthesize-audio
```

The MiniMax provider will use `MINIMAX_API_KEY` to log in with `mmx` if needed.

OpenAI TTS is available as a fallback:

```bash
OPENAI_API_KEY=sk-... PRESENTATION_TTS=openai npm run synthesize-audio
npm run synthesize-audio -- --provider=openai --voice=nova
```

Custom providers live under:

```bash
scripts/tts-providers/
```

Each provider implements `tts_synthesize <text> <out_path> [voice]`, with
optional `tts_check` and `tts_install_help`.

## Optional Static MP4 Export

```bash
npm install --save-dev playwright
npm run render-video
```

## Notes

- Do not commit `.secrets/`, `node_modules/`, `dist/`, Vite caches, or `.DS_Store`.
- `web-video-presentation-v3` is the fused v3 workflow. Its generated content
  belongs in `projects-v3/`.
- Scaffold script uses `$SKILL_DIR` for self-location — works from any path.
- The skill is compatible with: claude-code, cursor, codex-cli, gemini-cli,
  antigravity, Antigravity, opencode.
