#!/usr/bin/env bash
# generate-images.sh — 用 MiniMax API 为本视频生成配图
# 用法：bash scripts/generate-images.sh
set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
ROOT="$(cd "$SCRIPT_DIR/.." && pwd)"
IMG_DIR="$ROOT/public/images"
mkdir -p "$IMG_DIR"

echo "▸ 使用 MiniMax image generate 生成视频配图"
echo

# 图1：报纸头版背景纹理 — 用于 coldopen
echo "▸ 图1：报纸纹理背景"
mmx image generate \
  --prompt "A vintage newspaper front page layout, cream-colored paper texture with subtle grain, ink-black serif typography, editorial broadsheet style, 16:9 aspect ratio, clean minimal design with generous whitespace, no specific text visible" \
  --aspect-ratio "16:9" \
  --output "$IMG_DIR/newspaper-bg.png" 2>&1 || echo "  ⚠️ 生成失败（可稍后重试）"

echo

# 图2：深蓝学术研究背景 — 用于 signals-anthropic
echo "▸ 图2：学术研究背景"
mmx image generate \
  --prompt "Abstract academic research visualization, navy blue and white color scheme, data points and connection lines forming a network pattern, scholarly journal aesthetic, subtle grid overlay, 16:9 aspect ratio, clean and intellectual feel" \
  --aspect-ratio "16:9" \
  --output "$IMG_DIR/academic-bg.png" 2>&1 || echo "  ⚠️ 生成失败（可稍后重试）"

echo

# 图3：书籍与知识 — 用于 signals-tim-ferriss
echo "▸ 图3：书籍自由落体"
mmx image generate \
  --prompt "Five hardcover books falling or floating in empty space, warm library lighting, dust particles, dramatic composition, one book more prominent than others, cream and dark brown color palette, 16:9 aspect ratio, contemplative mood" \
  --aspect-ratio "16:9" \
  --output "$IMG_DIR/books-falling.png" 2>&1 || echo "  ⚠️ 生成失败（可稍后重试）"

echo

# 图4：天平/杠杆 — 用于 great-repricing
echo "▸ 图4：杠杆与天平"
mmx image generate \
  --prompt "A minimalist conceptual illustration of a lever and fulcrum, clean geometric style, elegant lines, white and cream background, one side of the lever highlighted with warm orange-red accent, representing judgment and leverage, 16:9 aspect ratio, sophisticated editorial illustration" \
  --aspect-ratio "16:9" \
  --output "$IMG_DIR/lever-fulcrum.png" 2>&1 || echo "  ⚠️ 生成失败（可稍后重试）"

echo
echo "✓ 图片生成完成。生成图片位于 $IMG_DIR"
echo "  如有失败项，可单独重试：mmx image generate --prompt \"...\" --aspect-ratio \"16:9\" --output public/images/<name>.png"
