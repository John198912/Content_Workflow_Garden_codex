# Claude Space

Claude Code **主生产空间**。`content_workflow_garden` 工作流的新创作默认在此执行。

不要默认到 `codex_space`——那是 Codex 实验空间。

## 项目

| 项目 | 源文案 | 状态 |
|---|---|---|
| `ai-era-value-revaluation-v2` | `drafts/2026-06-17-ai-era-value-revaluation-cc.md` | 8章/63步 + 63段配音 + 2张AI配图 |
| `ai-recursive-self-human-value` | slice-001-bilibili-video.md | 10章 |
| `my-video` | — | 原始参考 |

## 启动

```bash
cd /Users/lizhenjiang/content_workflow_garden/claude_space/projects/<project>/presentation
npm install
npm run dev       # http://localhost:5174
npm run build     # 生产构建
npm run extract-narrations
npm run synthesize-audio   # 默认 MiniMax · male-qn-jingying-jingpin
```

## 录制

- 手动：`http://localhost:5174/`
- 半自动（音频跟随）：`http://localhost:5174/?audio=1`
- 全自动：`http://localhost:5174/?auto=1`
