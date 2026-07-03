# Codex Space V3 Projects

This directory is reserved for projects created with the fused
`web-video-presentation-v3` workflow.

Keep v3 outputs here instead of `../projects/` so the original v1/v2 examples
and production references remain untouched.

## Create A New V3 Video

```bash
cd /Users/lizhenjiang/content_workflow_garden/codex_space
bash .agents/skills/web-video-presentation-v3/scripts/scaffold.sh \
  projects-v3/<project>/presentation \
  --theme=viz-studio
```

## Run A V3 Project

```bash
cd /Users/lizhenjiang/content_workflow_garden/codex_space/projects-v3/<project>/presentation
npm install
npm run dev
npm run build
npm run extract-narrations
npm run validate-chapters
npm run audit-rhythm
npm run synthesize-audio
```

Optional static MP4 export:

```bash
npm install --save-dev playwright
npm run render-video
```
