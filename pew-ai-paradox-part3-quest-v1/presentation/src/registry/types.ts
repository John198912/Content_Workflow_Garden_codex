import type { ComponentType } from "react";

export interface ChapterStepProps {
  step: number; // 0..(narrations.length - 1)
}

/**
 * One narration entry — the spoken text for that step.
 *
 * Empty string ("") means "no audio for this step" (e.g. silent transition
 * shot). Auto mode falls back to a short estimate when audio is missing or
 * the text is empty.
 */
export type Narration = string;

export interface ChapterDef {
  id: string;
  title: string;
  /**
   * Per-step narration text. **Length === total steps in this chapter.**
   * This is the single source of truth for step count and audio synthesis.
   */
  narrations: Narration[];
  Component: ComponentType<ChapterStepProps>;
}

/**
 * Validate a chapter array at module load time. Throws immediately on:
 * - Empty array (no chapters found — user likely deleted all chapter dirs)
 * - Duplicate ids (would silently corrupt stepper offsets & audio segments)
 * - Empty or missing narrations (would break audio synthesis & auto mode)
 * - Empty id (folder named "NN-" with no id after prefix strip)
 *
 * Usage:
 *   export const CHAPTERS = validateChapters([...]);
 */
export function validateChapters(chapters: ChapterDef[]): ChapterDef[] {
  if (chapters.length === 0) {
    throw new Error(
      "[chapters] No chapters found. Create at least one directory under src/chapters/NN-id/ with a .tsx component and narrations.ts.",
    );
  }
  const seen = new Set<string>();
  for (const ch of chapters) {
    if (!ch.id || ch.id.trim() === "") {
      throw new Error(
        "[chapters] Chapter has empty id. Ensure directory is named NN-<id> (e.g. 01-coldopen).",
      );
    }
    if (seen.has(ch.id)) {
      throw new Error(
        `[chapters] Duplicate id "${ch.id}". Each chapter must have a unique id.`,
      );
    }
    seen.add(ch.id);
    if (!ch.narrations || !Array.isArray(ch.narrations) || ch.narrations.length === 0) {
      throw new Error(
        `[chapters] Chapter "${ch.id}" has empty or missing narrations array.`,
      );
    }
  }
  return chapters;
}
