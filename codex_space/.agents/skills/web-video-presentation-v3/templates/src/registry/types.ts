import type { ComponentType } from "react";
import type { FormatPreset } from "../formatPresets";

export interface ChapterStepProps {
  step: number; // 0..(narrations.length - 1)
  chapterId: string;
  format: FormatPreset;
  captureMode: boolean;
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
  /**
   * Optional 1080x1920 implementation for short-video export.
   * Runtime preview may fall back to Component, but portrait validation/export
   * requires this to exist.
   */
  PortraitComponent?: ComponentType<ChapterStepProps>;
}
