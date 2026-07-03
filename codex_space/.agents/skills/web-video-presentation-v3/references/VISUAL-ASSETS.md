# 视觉素材与证据物件规划

视频不是把口播打成字幕。每个重要 step 都要有一个能被观众一眼理解的
“证据物件”：图片、文件、表格、账单、地图、剪报、报告页、流程图或可
程序化绘制的图形。

## 工程真相源

`outline.md` 末尾的素材清单只是**规划视图**，方便用户审稿和对齐。
进入工程实现后，图片资产以项目根目录的 `visual-assets.json` 为唯一真相源。

- 图片文件统一放在 `public/visuals/source/`、`public/visuals/generated/`
  或 `public/visuals/placeholder/` 下。
- 页面代码禁止直接写 `<img src="/...">` / `srcSet` / CSS `url(...)`。
  章节里必须通过 `src/visualAssets.ts` 的 `VisualImage` 引用 manifest 里的
  `assetId`。
- 程序化证据物件（CSS / SVG / Canvas）也登记进 `visual-assets.json`，
  但使用 `implementationPath / componentRef`，不要求图片文件 variant。
- 导出前必须跑 `npm run validate-visual-assets -- --mode=export`。缺图、
  破图、路径未登记、版权信息缺失都会失败。

## 素材类型

| 类型 | 何时使用 | 要求 |
|---|---|---|
| 真实公开素材 | 人物、产品、真实报告 / 新闻页必须可识别时 | 写清来源 / license / attribution；不伪造 logo / 截图 / 报告页 |
| 生成式素材 | 需要统一风格、避免版权依赖、表达抽象或匿名情节时 | 保存 prompt / negative prompt / model；禁止生成真实机构 logo 或假截图 |
| 程序化证据物件 | 数据、流程、日历、账单、排行榜、矩阵 | 优先用 CSS / SVG / Canvas 绘制，能精确承载数字 |
| placeholder | 素材未到位时 | 明确写 “image pending + 描述”，不拿无关图硬凑 |

## outline 素材清单格式

每章末尾或全片末尾按章节列：

```markdown
### 1. coldopen
- asset: coldopen-leaders
  - 用途：补足“AI 领导者集体改口”的第一屏主视觉
  - 类型：生成图 / 非写实新闻剪影
  - storyKind：narrative-scene
  - truthPolicy：anonymous
  - 展示：step 1，主展示 3-7s，横竖版都需要
  - prompt：三位 AI 行业领导者的匿名剪影资料卡，报纸半调风格...
  - 备用方案：CSS/SVG 三张剪影档案卡
  - 输出路径：public/visuals/generated/coldopen-leaders.png
```

规划视图必填字段：`asset id / 用途 / 类型 / storyKind / truthPolicy /
展示 step / prompt / 备用方案 / 输出路径`。工程字段以
`visual-assets.json` 为准。

## 默认图片类型：narrative-scene

默认生成图不是泛化装饰图，而是能让人与文案产生共鸣的**情节信息图**：

- 画面里应有人物 / 物件 / 场景 / 行动瞬间 / 情绪线索中的至少三项。
- 画面要回答：“这句口播为什么值得被看见？”而不是只提供背景气氛。
- 真实人物、真实机构、新闻页、产品 UI、报告页默认
  `truthPolicy: real-subject-forbidden`，不得用生成图伪造。改用真实公开素材、
  程序化证据物件或匿名抽象图。

`truthPolicy`：

- `abstract`：纯抽象概念，不指向真实主体。
- `anonymous`：匿名人物 / 背影 / 剪影 / 非真实机构。
- `source-derived`：从真实来源素材改编，必须写 source 信息。
- `real-subject-forbidden`：涉及真实主体，禁止生成图替代。

## 中文互联网视频的图片原则

- 主视觉文字优先中文。英文只做来源注释、档案标签或小号脚注。
- 画面里的英文界面词也尽量翻译：`INVOICE` 可译为“账单”，`REPORT`
  可译为“报告”，必要时保留小号英文原词。
- 生成图不要承载关键小字；关键文字由页面 HTML/CSS 叠加，避免图像模型
  把中文写错。
- 生成图 manifest 必须写 `generation.textInImage:false`，并在 prompt /
  negative prompt 中明确禁止可读文字、假标题、水印和 logo。
- 每页至少能回答：“这页的观点是什么？”和“它的证据物件是什么？”

## 生成式素材 prompt 基准

生成新闻调查类素材时默认写入：

- 16:9 或 4:3，留出裁切空间
- 低饱和、纸纹、半调、红笔标记、扫描件质感
- 无真实 logo、无可读假新闻标题、无随机英文水印
- 人物用匿名剪影 / 背影 / 半调资料照，不做真实名人肖像
- 关键中文由网页层叠加，不要求图片内出现可读中文

## Newsroom / 调查报社版补充

适用：资本市场叙事、AI 行业分析、公司裁员、报告解读、政策 / 财务 /
就业类内容。

页面结构库：

- 时间线日历 / S-1 文件夹
- 听证会证词 / 公开发言记录
- 红线批注 / fact check 卡
- 报纸剪报 / 标题抽条
- 预算表 / 发票 / 成本账单
- 调查报告页 / 数据墙
- KPI 排行榜 / token 消耗榜
- 地图测试 / 行业重构示意
- 职业价值重定价矩阵

信息密度规则：

- 页面中心必须有一个证据物件；主标题短时，用图像、表格、票据、剪报
  补足画面，不留大片无意义空白。
- 标题和关键中文手动按完整词语或标点换行；禁止浏览器把中文词随机拆开。
- 每个证据物件只承载 1 个主论点；复杂段落拆 step，而不是缩小字体硬塞。
