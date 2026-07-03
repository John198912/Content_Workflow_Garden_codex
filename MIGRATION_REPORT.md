# Migration Report

Date: 2026-05-31

## Goal

Reorganize `/Users/lizhenjiang/content_workflow_garden` into two independent
production workflow spaces:

- `claude_space` for Claude Code execution.
- `codex_space` for Codex adaptation and future optimization.

## Migrated

- `.claude/skills` -> `claude_space/.claude/skills`
- `.agents/skills` -> `codex_space/.agents/skills`
- `my-video` -> `claude_space/projects/my-video`

## Excluded

The following generated or local-only artifacts were intentionally not migrated:

- `node_modules`
- `dist`
- Vite caches
- temporary package caches
- `.DS_Store`

## Notes

- `public/audio` was treated as source media and migrated with `my-video`.
- The old nested `Users/lizhenjiang/content_workflow_garden/...` structure was
  treated as an obsolete export/copy artifact.
- `codex_space` intentionally does not contain the current `my-video` project.
  It starts with the migrated workflow skills only.

## Validation Checklist

- Claude skills copied and verified with `diff -qr`.
- Codex skills copied and verified with `diff -qr`.
- Claude video project copied and verified against the original while excluding
  generated/local artifacts.
- `npm install` completed from `package-lock.json` with no vulnerabilities.
- `npm run build` completed successfully.
- `npm run extract-narrations` extracted 39 segments from 7 chapters.

Validation regenerated `node_modules` and `dist` inside
`claude_space/projects/my-video/presentation`. They were not copied from the old
workspace.

## Codex Optimization Addendum

Date: 2026-05-31

`codex_space` is now the active Codex video creation bench:

- `web-video-presentation` was updated to upstream v1.2.1 and keeps Codex
  path/TTS portability patches.
- `web-design-engineer` was updated to upstream v1.2.1, including
  `references/style-recipes/`.
- `gpt-image-2` and `kb-retriever` documentation was synced from upstream.
- `claude_space/projects/my-video` was copied to `codex_space/projects/my-video`
  without `node_modules`, `dist`, Vite caches, or `.DS_Store`.
- MiniMax credentials are stored locally under `codex_space/.secrets/`, which is
  ignored by `.gitignore`.
