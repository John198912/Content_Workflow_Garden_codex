# TRAE Space — Web Video Presentation V3 工作流

本目录是从 `codex_space` 迁移适配到 TRAE Work 的 `web-video-presentation-v3` 工作流完整环境。

## 目录结构

```
trae_space/
├── .agents/
│   └── skills/
│       └── web-video-presentation-v3/   # 核心 Skill（脚手架、模板、主题、文档）
├── .secrets/                             # API Key 等敏感配置
│   └── minimax.env                       # MiniMax TTS 配置
├── projects-v3/                          # v3 项目产出目录
│   ├── cognitive-surrender-newsroom-v3/  # 示例项目：认知投降
│   └── README.md
└── README.md                             # 本文件
```

## 快速开始

### 1. 创建新视频项目

```bash
cd trae_space

# 列出所有可用主题
bash .agents/skills/web-video-presentation-v3/scripts/scaffold.sh --list-themes

# 创建项目（以 midnight-press 主题为例）
bash .agents/skills/web-video-presentation-v3/scripts/scaffold.sh \
  projects-v3/<your-project>/presentation \
  --theme=midnight-press
```

### 2. 开发与预览

```bash
cd projects-v3/<your-project>/presentation
npm install
npm run dev        # 默认 http://localhost:5174
```

### 3. 音频合成（可选）

```bash
npm run extract-narrations   # 扫所有章节 narrations.ts → audio-segments.json
npm run validate-chapters    # 校验章节注册 / step 覆盖
npm run audit-rhythm         # 检查节奏
npm run synthesize-audio     # 合成音频（默认 MiniMax）
```

### 4. 录屏导出

- **手动模式**：浏览器打开 `http://localhost:5174`，点击/方向键推进
- **Auto 模式**：`http://localhost:5174/?auto=1`，按 SPACE 自动播放
- **静帧 MP4**：`npm run render-video`（需安装 playwright 和 ffmpeg）

## 工作流总览

```
Phase 1   内容编写 → script.md + outline.md
   ▼
[Checkpoint Plan]     ← 对齐 5 件事：稿子/outline/主题/素材/开发模式
   ▼
Phase 2   网页开发 → 脚手架 → 第1章验收 → 第2~N章
   ▼
[Checkpoint Audio]    ← 是否合成音频
   ▼
Phase 3   音频合成（可选）
   ▼
Phase 4   录屏 + 后期
```

## 内置主题（26 套）

| ID | 中文名 | 风格 |
|---|---|---|
| midnight-press | 暗色印刷 | 电影感、终端气质、开发者审美 |
| newsroom | 报社 | 老派大报、纪录片气质 |
| swiss-ikb | 瑞士克莱因蓝 | 瑞士国际主义、极简克制 |
| viz-studio | 解析工作室 | 纯黑工作室、拟物界面 |
| indigo-porcelain | 靛蓝瓷 | 学术、思想期刊 |
| ... | ... | 共 26 套主题 |

运行 `bash .agents/skills/web-video-presentation-v3/scripts/scaffold.sh --list-themes` 查看完整列表。

## 与 codex_space 的差异

| 项目 | codex_space | trae_space |
|---|---|---|
| Skill 路径 | `codex_space/.agents/skills/` | `trae_space/.agents/skills/` |
| 项目路径 | `codex_space/projects-v3/` | `trae_space/projects-v3/` |
| manifest compat | codex-cli | trae-work（新增） |
| 文档路径引用 | codex_space | trae_space |

## 相关资源

- Skill 主文档：`.agents/skills/web-video-presentation-v3/SKILL.md`
- 章节开发指南：`.agents/skills/web-video-presentation-v3/references/CHAPTER-CRAFT.md`
- 主题系统：`.agents/skills/web-video-presentation-v3/references/THEMES.md`
- 音频合成：`.agents/skills/web-video-presentation-v3/references/AUDIO.md`
- 录屏导出：`.agents/skills/web-video-presentation-v3/references/RECORDING.md`
