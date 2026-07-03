# Codex Space

Codex Space 是 Codex 端的视频实验空间。

**⚠️ 默认新创作请在 `claude_space/` 进行**（主生产空间）。Codex Space 仅用于
明确需要 Codex Desktop 特性的实验任务。不要看到这里有最近的项目就默认在这里开工。

## Layout

- `.agents/skills/` contains the Codex-facing skills.
- `projects/` contains Codex video projects.
- `projects-v3/` contains projects created with the fused
  `web-video-presentation-v3` workflow. Do not mix v3 outputs into
  `projects/`.
- `.secrets/` contains local API keys and is intentionally ignored.

## Projects

| 项目 | 源文案 | 状态 | 说明 |
|---|---|---|---|
| `ai-value-revaluation-v1` | B站脚本改编版 | 6章/49步 | **原始版本，保留不动** |
| `my-video` | — | 示例项目 | 原始脚手架参考 |
| `my-video-v2` | — | 示例项目 | v2 脚手架参考 |

## V3 Projects

| 工作台 | 状态 | 说明 |
|---|---|---|
| `projects-v3/` | v3 融合版专用 | 使用 `web-video-presentation-v3` 创建的新项目全部放这里，避免和原版工作流产物混用 |

> **`ai-era-value-revaluation-v2` 已迁移到 `claude_space/`**（主生产空间）。

## 启动某个项目

```bash
cd /Users/lizhenjiang/content_workflow_garden/codex_space/projects/<project>/presentation
npm install
npm run dev        # 默认 http://localhost:5174
npm run build      # 生产构建
npm run extract-narrations   # 提取配音文本
npm run synthesize-audio     # 合成音频（默认 MiniMax / male-qn-jingying-jingpin）
```

Recording modes:

- Manual: `http://127.0.0.1:5174/`
- Audio-assisted: `http://127.0.0.1:5174/?audio=1`
- Full auto: `http://127.0.0.1:5174/?auto=1`

## Create A New Video

From `codex_space`:

```bash
bash .agents/skills/web-video-presentation/scripts/scaffold.sh projects/new-video/presentation --theme=midnight-press
```

Absolute paths are also supported:

```bash
bash /Users/lizhenjiang/content_workflow_garden/codex_space/.agents/skills/web-video-presentation/scripts/scaffold.sh /tmp/new-video/presentation --theme=newsroom
```

## Create A New V3 Video

V3 is the fused workflow: v2 production features plus v3 Vizplainer design
system, consolidated themes, design QA, rhythm audit, and optional static MP4
export. Keep its outputs under `projects-v3/`.

```bash
cd /Users/lizhenjiang/content_workflow_garden/codex_space
bash .agents/skills/web-video-presentation-v3/scripts/scaffold.sh \
  projects-v3/new-video/presentation \
  --theme=viz-studio
```

## Audio

MiniMax is the default TTS provider. The local API key is stored separately at:

```bash
/Users/lizhenjiang/content_workflow_garden/codex_space/.secrets/minimax.env
```

Load it before synthesizing audio:

```bash
cd /Users/lizhenjiang/content_workflow_garden/codex_space/projects/my-video/presentation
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

## Images

Use the Codex-side GPT Image skill for video assets:

```bash
/Users/lizhenjiang/content_workflow_garden/codex_space/.agents/skills/gpt-image-2
```

In Codex Desktop, this usually runs as Host-Native mode: the skill renders the
prompt and Codex's image tool generates the asset. Save prompts and generated
asset references inside the project that uses them, for example:

```bash
projects/my-video/assets/
projects/my-video/garden-gpt-image-2/prompt/
```

Only enable local API mode (`ENABLE_GARDEN_IMAGEGEN=1`) if you intentionally
want the skill scripts to call an OpenAI-compatible image API.

## Notes

- Do not edit `claude_space/` for Codex experiments.
- Do not commit `.secrets/`, `node_modules/`, `dist/`, Vite caches, or `.DS_Store`.
- `web-video-presentation` tracks upstream v1.2.1 plus Codex path and TTS
  portability patches.
- `web-video-presentation-v3` is the fused next workflow. Its generated content
  belongs in `projects-v3/`, not `projects/`.
- `web-design-engineer` tracks upstream v1.2.1 and includes style recipes for
  visual direction work.
