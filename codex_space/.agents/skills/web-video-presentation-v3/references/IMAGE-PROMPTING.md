# 图片资产提示词模板

本文件用于把 `article.md` / `script.md` / `outline.md` 转成
`visual-assets.json` 中可追踪的图片资产。默认目标不是装饰配图，而是
`narrative-scene`：能与口播文案产生共鸣、包含情节信息的视觉瞬间。

## 资产规划提示词

把下面模板交给内容规划 agent，用来从整片内容生成 asset plan：

```text
你是视频网页的图片资产策划。请读取原始素材、口播稿、outline、主题气质和输出格式，
规划 visual-assets.json 的 assets[]。

输入：
- article.md：<原文重点或路径>
- script.md：<口播稿或路径>
- outline.md：<章节 / step / 信息池>
- theme：<theme id + descriptionZh + mood>
- format：landscape | both
- image density：light | balanced | image-led

要求：
1. 默认 storyKind 使用 narrative-scene：画面包含人物/物件/场景/行动瞬间/情绪线索。
2. 真实人物、真实机构、新闻页、产品 UI、报告页默认 truthPolicy=real-subject-forbidden。
3. 关键中文、数据、引用、标签由 HTML/CSS 叠加，不进入图片。
4. 每个主图 step 的展示应匹配 3-7 秒信息量；超过 7 秒拆 step 或 multi-step-hold。
5. both 格式下，hero/evidence/narrative 图要给 portrait variant，或 shared + focalPoint/cropBox。
6. 程序化证据物件用 type=programmatic，不生成图片文件。

输出字段：
id, type, status, purpose, role, storyKind, truthPolicy, emotionIntent, alt,
placements, fallback, variants 或 implementationPath/componentRef, source 或 generation。
```

## 单图生成提示词

针对 `type=generated` 的单张图，用下面模板生成模型 prompt：

```text
Create one narrative-scene image for a web video presentation.

Content intent:
- spoken line: <对应口播>
- chapter/step: <chapter>:<step>
- purpose: <这张图要证明/放大的观点>
- emotion intent: <观众应感到的情绪>

Scene:
- subject: <匿名人物/物件/场景>
- action moment: <一个正在发生的瞬间>
- evidence object: <可被一眼识别的证据物件>
- composition: <16:9 / 9:16 / 4:5 / 1:1，主体位置，留白区>
- style: <来自主题的 mood，不要照搬主题色值>
- lighting/color: <低/中/高饱和，明暗，材质>

Rules:
- no real logos, no fake UI screenshots, no fake news pages, no fake report pages
- no readable text, no Chinese characters, no random English words, no watermark
- leave clean negative space for HTML/CSS labels
- if people appear, use anonymous silhouettes/backs/non-identifiable faces
```

Negative prompt 基准：

```text
real company logo, readable headline, fake screenshot, fake dashboard,
fake newspaper, fake report page, watermark, random text, garbled text,
celebrity likeness, identifiable real person, tiny illegible typography
```

## Manifest 记录

生成后必须把模型名、生成时间、prompt、negativePrompt、`textInImage:false`
写回 `visual-assets.json`。图片文件放到 `public/visuals/generated/`，
随后运行：

```bash
npm run visual-assets:refresh
npm run validate-visual-assets
```
