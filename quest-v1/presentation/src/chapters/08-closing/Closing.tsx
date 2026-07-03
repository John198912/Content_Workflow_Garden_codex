import type { ChapterStepProps } from "../../registry/types";
import { MaskReveal } from "../../components/MaskReveal";
import "./Closing.css";

/**
 * Chapter 8 · closing — 收束：你没得选
 * CSS prefix: .cl-   ·   3 steps (0–2)   ·   theme: newsroom-v2
 *
 * 动画差异化策略：
 *   step 0 — MaskReveal 擦除 hero 问句 + 大问号 scale 弹出
 *   step 1 — 背景六股条状渐入 + hero 标语 slide-in
 *   step 2 — 收束标题 slide-in + 「下期见」fade 预告
 */

const FORCE_LABELS = [
  { text: "经济压力", top: "18%", left: "8%" },
  { text: "社交裹挟", top: "55%", left: "72%" },
  { text: "工具依赖", top: "30%", left: "60%" },
  { text: "制度推力", top: "70%", left: "15%" },
  { text: "认知惯性", top: "22%", left: "35%" },
  { text: "信息茧房", top: "65%", left: "50%" },
] as const;

export default function Closing({ step }: ChapterStepProps) {
  /* ── step 0: 回扣矛盾 — MaskReveal 擦问句 + 问号弹出 ── */
  if (step === 0) {
    return (
      <div className="cl-stage cl-question-scene">
        <div className="cl-question-header">
          <span className="cl-kicker">回扣矛盾</span>
          <div className="rule cl-rule" />
        </div>
        <div className="cl-question-body">
          <div className="cl-question-mark cl-mark-in">?</div>
          <MaskReveal show delay={400} duration={800}>
            <h1 className="cl-question-hero">你这么怕AI</h1>
          </MaskReveal>
          <MaskReveal show delay={900} duration={800}>
            <h1 className="cl-question-hero cl-accent">为什么每天都在用？</h1>
          </MaskReveal>
        </div>
      </div>
    );
  }

  /* ── step 1: 不是你想用 — 六股条状渐入 + slide ── */
  if (step === 1) {
    return (
      <div className="cl-stage cl-force-scene">
        <div className="cl-force-bars">
          {FORCE_LABELS.map((item, i) => (
            <span
              key={i}
              className="cl-force-label"
              style={{
                ["--i" as string]: String(i),
                top: item.top,
                left: item.left,
              }}
            >
              {item.text}
            </span>
          ))}
        </div>
        <div className="v2-particles in" />
        <div className="cl-force-content">
          <span className="cl-kicker">结构性力量</span>
          <MaskReveal show delay={600} duration={800}>
            <h1 className="cl-force-hero">
              不是你想用，<br />是你<span className="cl-accent">没得选</span>
            </h1>
          </MaskReveal>
          <p className="cl-force-sub">
            六股你看不见的力量，正在把你推进去
          </p>
        </div>
      </div>
    );
  }

  /* ── step 2: 下期预告 — slide-in 收束 ── */
  return (
    <div className="cl-stage cl-next-scene">
      <div className="cl-next-content cl-slide-in">
        <span className="cl-kicker">下期预告</span>
        <MaskReveal show delay={400} duration={800}>
          <h1 className="cl-next-hero">
            使用AI根本<br />不是一个<span className="cl-accent">选择</span>
          </h1>
        </MaskReveal>
        <div className="cl-next-divider" />
        <p className="cl-next-teaser">下期见</p>
      </div>
    </div>
  );
}
