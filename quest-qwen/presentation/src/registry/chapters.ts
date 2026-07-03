import type { ChapterDef } from "./types";
import { validateChapters } from "./types";
import type { ComponentType } from "react";

/**
 * Auto-discovery chapter registry.
 *
 * Chapters are discovered by scanning `src/chapters/<NN>-<id>/` directories.
 * Each chapter directory MUST contain:
 *   - A `.tsx` component file (default export, receives `{ step: number }`)
 *   - A `narrations.ts` file (named export `narrations: string[]`)
 *
 * Order is determined by the directory name prefix (`01-`, `02-`, ...).
 * The chapter `id` is derived by stripping the numeric prefix.
 *
 * To add a chapter:  create `src/chapters/<NN>-<id>/` with the two files.
 * To remove a chapter: delete the directory.
 * To reorder: rename the numeric prefix.
 *
 * No manual registration needed — eliminates duplicate-id bugs, import
 * alias conflicts, and Mode C parallel merge conflicts on this file.
 */

/* eslint-disable @typescript-eslint/no-explicit-any */
const narrationModules = import.meta.glob<{
  narrations: string[];
  title?: string;
}>("../chapters/*/narrations.ts", { eager: true });

const componentModules = import.meta.glob<{ default: ComponentType<any> }>(
  "../chapters/*/*.tsx",
  { eager: true },
);
/* eslint-enable @typescript-eslint/no-explicit-any */

function buildChapters(): ChapterDef[] {
  const chapters: ChapterDef[] = [];

  // Sort narration paths → directory name order = presentation order
  const narrationPaths = Object.keys(narrationModules).sort();

  // Collect all folders that have .tsx components
  const foldersWithComponent = new Set<string>();
  for (const p of Object.keys(componentModules)) {
    const m = p.match(/\/chapters\/([^/]+)\//);
    if (m) foldersWithComponent.add(m[1]!);
  }

  // Reverse check: folders with .tsx but no narrations.ts → throw
  for (const folder of foldersWithComponent) {
    if (!narrationPaths.some((p) => p.includes(`/chapters/${folder}/`))) {
      throw new Error(
        `[chapters] Folder "${folder}" has .tsx but no narrations.ts. Both files are required.`,
      );
    }
  }

  for (const narPath of narrationPaths) {
    const folderMatch = narPath.match(/\/chapters\/([^/]+)\/narrations\.ts$/);
    if (!folderMatch) continue;
    const folder = folderMatch[1]!;

    // Extract id: strip leading "NN-" prefix (e.g. "01-example" → "example")
    const id = folder.replace(/^\d+-/, "");

    // Find the .tsx component in the same folder
    const compPath = Object.keys(componentModules).find(
      (p) =>
        p.includes(`/chapters/${folder}/`) &&
        p.endsWith(".tsx"),
    );
    if (!compPath) {
      throw new Error(
        `[chapters] Folder "${folder}" has narrations.ts but no .tsx component. Both files are required.`,
      );
    }

    const mod = narrationModules[narPath]!;
    const compMod = componentModules[compPath]!;

    chapters.push({
      id,
      title: mod.title ?? id,
      narrations: mod.narrations,
      Component: compMod.default,
    });
  }

  return chapters;
}

export const CHAPTERS: ChapterDef[] = validateChapters(buildChapters());
