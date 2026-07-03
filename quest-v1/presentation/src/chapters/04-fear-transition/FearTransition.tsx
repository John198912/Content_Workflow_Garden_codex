import type { ChapterStepProps } from "../../registry/types";
import { MaskReveal } from "../../components/MaskReveal";
import "./FearTransition.css";

/**
 * Chapter 4 · fear-transition — 恐惧过渡
 * CSS prefix: .ft-   ·   2 steps (0–1)   ·   theme: newsroom-v2
 *
 * 动画差异化策略：
 *   step 0 — 三标签灰化（opacity 1→0.35 递进 dimming）
 *   step 1 — 分界线生长 + MaskReveal 擦除大字标语
 */

const FEARS = [
  { num: "01", text: "工作" },
  { num: "02", text: "隐私" },
  { num: "03", text: "变笨" },
] as const;

export default function FearTransition({ step }: ChapterStepProps) {
  /* ── step 0: 三层恐惧灰化 ── */
  if (step === 0) {
    return (
      <div className="ft-stage ft-gray-scene ft-dim-bg">
        <div className="ft-gray-header">
          <span className="ft-gray-kicker">前三层 · 你能看到的恐惧</span>
          <div className="rule ft-rule" />
        </div>
        <div className="ft-gray-labels">
          {FEARS.map((fear, i) => (
            <div
              key={fear.num}
              className="ft-fear-label ft-label-fade"
              style={{ ["--i" as string]: String(i) }}
            >
              <span className="ft-fear-num">{fear.num}</span>
              <span className="ft-fear-text">{fear.text}</span>
            </div>
          ))}
        </div>
        <p className="ft-gray-note ft-stamp-in" style={{ ["--i" as string]: "3" }}>
          它们真实、重要——<span className="ft-accent">但不是全部</span>
        </p>
      </div>
    );
  }

  /* ── step 1: 分界线 + 大字标语 ── */
  return (
    <div className="ft-stage ft-divide-scene">
      <div className="ft-divide-header">
        <span className="ft-divide-kicker">分界线</span>
        <div className="rule ft-rule" />
      </div>
      <div className="ft-divide-line" />
      <MaskReveal show delay={500} duration={900} className="ft-divide-mask">
        <h1 className="ft-divide-headline">
          关于<span className="ft-accent">「人是什么」</span>的深层提醒
        </h1>
      </MaskReveal>
      <p className="ft-divide-sub ft-stamp-in" style={{ ["--i" as string]: "1" }}>
        接下来的五层，你可能从来没有被允许认真想过
      </p>
    </div>
  );
}
