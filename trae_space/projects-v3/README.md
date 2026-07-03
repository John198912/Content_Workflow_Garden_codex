# TRAE Space V3 Projects

此目录用于存放使用 `web-video-presentation-v3` 工作流创建的项目。

## 创建新 V3 视频项目

```bash
cd /Users/lizhenjiang/content_workflow_garden/trae_space
bash .agents/skills/web-video-presentation-v3/scripts/scaffold.sh \
  projects-v3/<project>/presentation \
  --theme=viz-studio
```

## 运行 V3 项目

```bash
cd /Users/lizhenjiang/content_workflow_garden/trae_space/projects-v3/<project>/presentation
npm install
npm run dev
npm run build
npm run extract-narrations
npm run validate-chapters
npm run audit-rhythm
npm run synthesize-audio
```

可选静帧 MP4 导出：

```bash
npm install --save-dev playwright
npm run render-video
```
