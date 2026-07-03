import type { Narration } from "../../registry/types";

/**
 * Per-step narration for this chapter.
 *
 * Length === number of steps the chapter component renders.
 * Index i === the spoken text for `step === i` in `Example.tsx`.
 *
 * Audio synthesis uses this file directly (see scripts/extract-narrations.ts).
 * Auto-play mode plays `public/audio/<chapter-id>/<i+1>.mp3` at each step
 * and advances when the audio ends (+ a tiny trail pad).
 *
 * Empty string ("") = no audio for this step (silent transition);
 * Auto mode falls back to a short estimate so the presentation still
 * progresses.
 *
 * Rule of thumb: visual animation duration MUST be ≤ narration duration.
 * If your animation needs more time, write longer narration, split the
 * step, or speed the animation up — there is no "minimum hold" knob.
 */
export const narrations: Narration[] = [
  // step 0 — magazine cover
  "这是示例章节的第一步。请把这里换成你的开场观点，让观众先知道这一章要解决什么问题。",
  // step 1 — split layout
  "第二步展示核心拆解。每个数组元素对应章节里 step 等于 N 的那一屏，长度必须严格相等。",
  // step 2 — pull-quote close
  "第三步收束结论。这个数组就是音频合成、自动播放和静帧导出的共同真相源，避免章节代码漂移。",
];
