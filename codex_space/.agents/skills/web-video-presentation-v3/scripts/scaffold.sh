#!/usr/bin/env bash
# ─────────────────────────────────────────────────────────────
# scaffold.sh —— 一键脚手架，创建一个 video-presentation 项目。
#
# 用法：
#   bash scripts/scaffold.sh <target-dir> [--theme=<id>] [--format=landscape|both]
#   bash scripts/scaffold.sh --list-themes
#
# 例子：
#   bash <path-to-web-video-presentation>/scripts/scaffold.sh ./presentation
#   bash <path-to-web-video-presentation>/scripts/scaffold.sh ./talk --theme=paper-press
#   bash <path-to-web-video-presentation>/scripts/scaffold.sh --list-themes
#
# 跑完后，看 SKILL.md "Phase 2.4 实现单章" + references/CHAPTER-CRAFT.md
# 了解每章怎么写。卡壳时翻 references/EXAMPLES/ 找完整章节 anchor。
#
# 之后切换主题，覆盖一个文件即可：
#   node <path-to-web-video-presentation>/scripts/extract-theme.mjs \
#     <path-to>/themes/all-themes.css <id> <project>/src/styles/tokens.css
#
# 存储模型：所有主题合并在 themes/all-themes.css（[data-theme="<id>"] 选择器）
# + themes/all-themes-meta.json（主题元数据）。脚手架时用 extract-theme.mjs
# 把选定主题的块展开成 :root 写到产物的 tokens.css —— 产物结构不变。
# ─────────────────────────────────────────────────────────────
set -euo pipefail

SKILL_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
TEMPLATES="$SKILL_DIR/templates"
THEMES_DIR="$SKILL_DIR/themes"
THEMES_CSS="$THEMES_DIR/all-themes.css"
THEMES_META="$THEMES_DIR/all-themes-meta.json"
EXTRACT="$SKILL_DIR/scripts/extract-theme.mjs"
CREATE_VITE_VERSION="8.0.2"
DEFAULT_THEME="midnight-press"

list_themes() {
  echo "可用主题（来自 ${THEMES_CSS}）:"
  echo
  node "$EXTRACT" --list "$THEMES_META"
  echo "用 --theme=<id> 选定一个。默认：${DEFAULT_THEME}。"
}

# ── 解析参数 ──
TARGET=""
THEME="$DEFAULT_THEME"
FORMAT_MODE="landscape"
for arg in "$@"; do
  case "$arg" in
    --list-themes)
      list_themes
      exit 0
      ;;
    --theme=*)
      THEME="${arg#--theme=}"
      ;;
    --format=*)
      FORMAT_MODE="${arg#--format=}"
      ;;
    --*)
      echo "✗ 未知参数: $arg" >&2
      exit 1
      ;;
    *)
      if [[ -z "$TARGET" ]]; then TARGET="$arg"; fi
      ;;
  esac
done

TARGET="${TARGET:-presentation}"

case "$FORMAT_MODE" in
  landscape|both) ;;
  portrait)
    echo "✗ 暂不支持 --format=portrait-only；请用 --format=both 生成横竖双格式。" >&2
    exit 1
    ;;
  *)
    echo "✗ 未知格式 '${FORMAT_MODE}'。可用：landscape | both" >&2
    exit 1
    ;;
esac

if [[ ! -f "$THEMES_CSS" ]]; then
  echo "✗ 找不到合并主题文件：$THEMES_CSS" >&2
  exit 1
fi
# 校验主题 id 是否存在于合并文件中（grep 选择器即可）
if ! grep -q "\[data-theme=\"${THEME}\"\]" "$THEMES_CSS"; then
  echo "✗ 找不到主题 '${THEME}'。可用主题：" >&2
  echo >&2
  grep -oE '\[data-theme="[^"]+"\]' "$THEMES_CSS" | sed -E 's/.*"([^"]+)".*/    • \1/' >&2
  exit 1
fi

case "$TARGET" in
  /*) TARGET_PATH="$TARGET" ;;
  *) TARGET_PATH="$(pwd)/$TARGET" ;;
esac
TARGET_PARENT_RAW="$(dirname "$TARGET_PATH")"
TARGET_NAME="$(basename "$TARGET_PATH")"

if [[ -z "$TARGET_NAME" || "$TARGET_NAME" == "/" ]]; then
  echo "✗ 目标目录 '${TARGET}' 无效。" >&2
  exit 1
fi

mkdir -p "$TARGET_PARENT_RAW"
TARGET_PARENT="$(cd "$TARGET_PARENT_RAW" && pwd -P)"
TARGET_ABS="$TARGET_PARENT/$TARGET_NAME"

if [[ -d "$TARGET_ABS" && -n "$(ls -A "$TARGET_ABS" 2>/dev/null || true)" ]]; then
  echo "✗ 目标目录 '${TARGET_ABS}' 已存在且非空，已中止。" >&2
  exit 1
fi

if ! command -v npm >/dev/null; then
  echo "✗ 需要 npm，但在 PATH 里没找到。" >&2
  exit 1
fi

echo "▸ 在 $TARGET_ABS 创建 Vite + React + TS 项目"
echo "▸ 使用主题：$THEME"
echo "▸ 页面格式：$FORMAT_MODE"
(cd "$TARGET_PARENT" && npm create "vite@$CREATE_VITE_VERSION" "$TARGET_NAME" -- --template react-ts >/dev/null)

cd "$TARGET_ABS"
echo "▸ 安装依赖（可能要等一会）..."
npm install >/dev/null 2>&1

echo "▸ 安装 tsx（用于 extract-narrations 脚本）..."
npm install --save-dev tsx >/dev/null 2>&1

echo "▸ 用演示骨架替换默认 boilerplate"

# 干掉我们不要的 Vite 默认 boilerplate
rm -f \
  src/App.tsx src/App.css \
  src/main.tsx src/index.css \
  src/assets/react.svg \
  public/vite.svg \
  README.md
rmdir src/assets 2>/dev/null || true

# 把脚手架文件拷到项目根
mkdir -p \
  src/styles src/hooks src/components src/registry \
  src/chapters/01-example \
  public/visuals/source public/visuals/generated public/visuals/placeholder \
  public scripts

cp "$TEMPLATES/vite.config.ts" .
cp "$TEMPLATES/index.html" .

cp "$TEMPLATES/src/main.tsx" src/main.tsx
cp "$TEMPLATES/src/App.tsx"  src/App.tsx
cp "$TEMPLATES/format-presets.json" format-presets.json
cp "$TEMPLATES/visual-assets.json" visual-assets.json
cp "$TEMPLATES/visual-assets.schema.json" visual-assets.schema.json
node <<'NODE'
const fs = require("fs");
const presets = JSON.parse(fs.readFileSync("format-presets.json", "utf8"));
const ids = Object.keys(presets);
const union = ids.map((id) => JSON.stringify(id)).join(" | ");
const entries = ids.map((id) => {
  const p = presets[id];
  return `  ${id}: { id: ${JSON.stringify(id)}, width: ${p.width}, height: ${p.height} },`;
}).join("\n");
fs.writeFileSync("src/formatPresets.ts", `export type PresentationFormat = ${union};

export interface FormatPreset {
  id: PresentationFormat;
  width: number;
  height: number;
}

// Generated from ../format-presets.json by scaffold.sh. Keep the JSON as
// the source of truth so browser/runtime and Node export scripts agree.
export const FORMAT_PRESETS: Record<PresentationFormat, FormatPreset> = {
${entries}
};

export const DEFAULT_FORMAT: PresentationFormat = "landscape";

export function parsePresentationFormat(
  raw: string | null | undefined,
): FormatPreset {
  if (raw && raw in FORMAT_PRESETS) {
    return FORMAT_PRESETS[raw as PresentationFormat];
  }
  if (raw) {
    console.warn(
      \`Unknown presentation format "\${raw}", falling back to landscape.\`,
    );
  }
  return FORMAT_PRESETS[DEFAULT_FORMAT];
}

export function readPresentationFormat(): FormatPreset {
  if (typeof window === "undefined") return FORMAT_PRESETS[DEFAULT_FORMAT];
  const raw = new URLSearchParams(window.location.search).get("format");
  return parsePresentationFormat(raw);
}
`);
NODE

# tokens.css 来自所选主题 —— 从合并文件抽块展开成 :root
node "$EXTRACT" "$THEMES_CSS" "$THEME" src/styles/tokens.css
cp "$TEMPLATES/src/styles/base.css"         src/styles/base.css
cp "$TEMPLATES/src/styles/animations.css"   src/styles/animations.css
cp "$TEMPLATES/src/styles/fonts.css"        src/styles/fonts.css

cp "$TEMPLATES/src/hooks/useStageScale.ts"   src/hooks/useStageScale.ts
cp "$TEMPLATES/src/hooks/useStepper.ts"      src/hooks/useStepper.ts
cp "$TEMPLATES/src/hooks/useAudioPlayer.ts"  src/hooks/useAudioPlayer.ts
cp "$TEMPLATES/src/hooks/useAutoMode.ts"     src/hooks/useAutoMode.ts
cp "$TEMPLATES/src/visualAssets.ts"          src/visualAssets.ts

cp "$TEMPLATES/src/components/Stage.tsx"          src/components/Stage.tsx
cp "$TEMPLATES/src/components/MaskReveal.tsx"     src/components/MaskReveal.tsx
cp "$TEMPLATES/src/components/ProgressBar.tsx"    src/components/ProgressBar.tsx
cp "$TEMPLATES/src/components/ProgressBar.css"    src/components/ProgressBar.css
cp "$TEMPLATES/src/components/AutoStartGate.tsx"  src/components/AutoStartGate.tsx
cp "$TEMPLATES/src/components/AutoStartGate.css"  src/components/AutoStartGate.css
cp "$TEMPLATES/src/components/AutoToggle.tsx"     src/components/AutoToggle.tsx
cp "$TEMPLATES/src/components/AutoToggle.css"     src/components/AutoToggle.css

cp "$TEMPLATES/src/registry/types.ts"    src/registry/types.ts

cp "$TEMPLATES/src/chapters/01-example/Example.tsx"     src/chapters/01-example/Example.tsx
cp "$TEMPLATES/src/chapters/01-example/Example.css"     src/chapters/01-example/Example.css
cp "$TEMPLATES/src/chapters/01-example/narrations.ts"   src/chapters/01-example/narrations.ts

if [[ "$FORMAT_MODE" == "both" ]]; then
  cp "$TEMPLATES/src/chapters/01-example/ExamplePortrait.tsx"  src/chapters/01-example/ExamplePortrait.tsx
  cp "$TEMPLATES/src/chapters/01-example/ExamplePortrait.css"  src/chapters/01-example/ExamplePortrait.css
  cat > src/registry/chapters.ts <<'TS'
import type { ChapterDef } from "./types";
import ExampleChapter from "../chapters/01-example/Example";
import ExamplePortraitChapter from "../chapters/01-example/ExamplePortrait";
import { narrations as exampleNarrations } from "../chapters/01-example/narrations";

export const CHAPTERS: ChapterDef[] = [
  {
    id: "example",
    title: "示例章节",
    narrations: exampleNarrations,
    Component: ExampleChapter,
    PortraitComponent: ExamplePortraitChapter,
  },
];
TS
else
  cat > src/registry/chapters.ts <<'TS'
import type { ChapterDef } from "./types";
import ExampleChapter from "../chapters/01-example/Example";
import { narrations as exampleNarrations } from "../chapters/01-example/narrations";

export const CHAPTERS: ChapterDef[] = [
  {
    id: "example",
    title: "示例章节",
    narrations: exampleNarrations,
    Component: ExampleChapter,
  },
];
TS
fi

# Audio pipeline scripts (chapter validation + extract-narrations +
# synthesize-audio runner + rhythm audit + optional static video render +
# pluggable TTS providers).
cp "$TEMPLATES/scripts/extract-narrations.ts"  scripts/extract-narrations.ts
cp "$TEMPLATES/scripts/validate-chapters.ts"   scripts/validate-chapters.ts
cp "$TEMPLATES/scripts/validate-visual-assets.ts" scripts/validate-visual-assets.ts
cp "$TEMPLATES/scripts/refresh-visual-assets.ts"  scripts/refresh-visual-assets.ts
cp "$TEMPLATES/scripts/audit-rhythm.ts"        scripts/audit-rhythm.ts
cp "$TEMPLATES/scripts/synthesize-audio.sh"    scripts/synthesize-audio.sh
cp "$TEMPLATES/scripts/render-video.cjs"       scripts/render-video.cjs
chmod +x scripts/synthesize-audio.sh

mkdir -p scripts/tts-providers
cp "$TEMPLATES/scripts/tts-providers/README.md"   scripts/tts-providers/README.md
cp "$TEMPLATES/scripts/tts-providers/minimax.sh"  scripts/tts-providers/minimax.sh
cp "$TEMPLATES/scripts/tts-providers/openai.sh"   scripts/tts-providers/openai.sh

# Wire the audio scripts into npm so contributors don't have to remember
# the exact command. Uses node to merge into the existing package.json.
node -e '
const fs = require("fs");
const p = JSON.parse(fs.readFileSync("package.json", "utf8"));
p.scripts = Object.assign({}, p.scripts, {
  "validate-chapters":  "tsx scripts/validate-chapters.ts",
  "validate-visual-assets": "tsx scripts/validate-visual-assets.ts",
  "visual-assets:refresh": "tsx scripts/refresh-visual-assets.ts",
  "extract-narrations": "tsx scripts/extract-narrations.ts",
  "audit-rhythm":       "tsx scripts/audit-rhythm.ts",
  "synthesize-audio":   "bash scripts/synthesize-audio.sh",
  "render-video":       "node scripts/render-video.cjs",
});
fs.writeFileSync("package.json", JSON.stringify(p, null, 2) + "\n");
'

# 留个标记，以后能查这个项目从哪个主题起步的
{
  echo "$THEME"
} > .theme

# 跑一次 typecheck 确认接线 OK
echo "▸ 跑 typecheck ..."
if npx tsc --noEmit; then
  echo "✓ typecheck 通过"
else
  echo "✗ typecheck 失败 —— 请看上面的错误" >&2
  exit 1
fi

cat <<EOF

✓ 完成。下一步：

  1. cd $TARGET_ABS
  2. npm run dev      # 默认 http://localhost:5174（被占会自动换端口）

当前主题：${THEME}（见 .theme）
页面格式：${FORMAT_MODE}

然后：

  • 点舞台任意位置推进全局 step 计数器。
  • 鼠标移到底部边缘可显出进度条；鼠标移到右上角可显出播放模式切换。
  • 把 src/chapters/01-example/ 替换成你自己的章节
    （流程见 SKILL.md "Phase 2.4 实现单章" —— 每章一次到位完整版本，
     不分骨架 / 精修两步；动画选型由 chapter agent 按 CHAPTER-CRAFT.md
     Part 0 原则 7 + Part 1 五问决定）。
  • 在 src/registry/chapters.ts 注册每个新章节。
  • 图片资产先登记到 visual-assets.json，并通过 src/visualAssets.ts 里的
    VisualImage 引用；不要在章节里直接写 <img src="/..."> 或 CSS url(...)。
  • **每章必须有 narrations.ts**（与 Example.tsx 同目录），
    数组长度 = step 数，是音频合成 + Auto 模式的唯一真相源。
  • 如果本项目是 --format=both，每章还必须注册 PortraitComponent；
    竖版 CSS 用 .pv-* 前缀，并包在 .stage-frame[data-format="portrait"] 下。
  • 章节改了就 bump src/hooks/useStepper.ts 的 STORAGE_KEY 末尾版本号。

录制：

  • 手动模式：直接打开 http://localhost:5174（点击 / 方向键推进）
  • 竖版预览：http://localhost:5174/?format=portrait（仅 --format=both 项目完整支持）
  • 半自动：URL 加 ?audio=1 — 音频跟 step 切，但你手动推进
  • 全自动录屏：URL 加 ?auto=1 — 按一次 SPACE 启动，整片自动播 + 推进
  • 竖版全自动：http://localhost:5174/?format=portrait&auto=1
                按 M 键随时切换三种模式。

音频合成（可选，录制前做）：

  npm run extract-narrations    # 扫所有章节 narrations.ts → audio-segments.json
  npm run validate-chapters     # 校验章节注册 / step 覆盖 / narrations / segments 是否一致
  npm run validate-visual-assets # 校验 visual-assets.json / 图片路径 / 章节引用纪律
  npm run visual-assets:refresh  # 自动回填图片 width/height/ratio/sha256
  npm run validate-chapters -- --format=both      # 横竖双格式项目用
  npm run audit-rhythm          # 检查 LONG / SHORT / CHECK，先修切分再合成
  npm run synthesize-audio      # 默认 minimax provider 合成 → public/audio/<id>/<step>.mp3
                                # 换 provider：PRESENTATION_TTS=<name> npm run synthesize-audio
                                # 自定义 / 没装 mmx 见 scripts/tts-providers/README.md

自动导出 MP4（可选；静帧 + 每步音频，动效成片仍建议用 ?auto=1 录屏）：

  npm install --save-dev playwright
  npm run render-video          # 需要 dev server、ffmpeg/ffprobe、Chrome/Chromium
  PRESENTATION_FORMAT=portrait npm run render-video
                                # env: PRESENTATION_URL / PRESENTATION_FORMAT / PRESENTATION_OUT / PRESENTATION_TRAIL_MS

写章节时必读（单一入口，路径在 SKILL 仓库内）：

  • $SKILL_DIR/references/CHAPTER-CRAFT.md
      Part 0 十条原则 / Part 1 开工 5 问 / Part 2 关系→动作决策树 /
      Part 3 视觉工具箱 / Part 4 时长 / Part 5 反 AI 味反模式 /
      Part 6 代码硬规则 / Part 7 完工自检 / Part 8 反馈速查
  • $SKILL_DIR/themes/all-themes-meta.json（查 "$THEME" 这条）
      看 descriptionZh / mood / bestFor —— 参考主题气质
      （动画 / 时长 / 字号 / emoji 由 chapter agent 在每章自由决定）
      列全部：node $SKILL_DIR/scripts/extract-theme.mjs --list \
              $SKILL_DIR/themes/all-themes-meta.json

卡壳时可翻：

  • $SKILL_DIR/references/EXAMPLES/
      完整章节 anchor（钩子型 / 列举型）—— 看"形"，不要照搬

要换一个主题，重新展开 tokens.css 即可：
  node $SKILL_DIR/scripts/extract-theme.mjs \
    $SKILL_DIR/themes/all-themes.css <id> src/styles/tokens.css
  # 列全部主题：node $SKILL_DIR/scripts/extract-theme.mjs --list \
  #   $SKILL_DIR/themes/all-themes-meta.json

想自创主题，看 $SKILL_DIR/references/THEMES.md。

EOF
