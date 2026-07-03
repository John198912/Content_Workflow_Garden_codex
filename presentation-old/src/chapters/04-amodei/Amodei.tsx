import { MaskReveal } from "../../components/MaskReveal";
import type { ChapterStepProps } from "../../registry/types";
import "./Amodei.css";

export default function AmodeiChapter({ step }: ChapterStepProps) {
  if (step === 0) {
    return (
      <div className="am-scene scene-pad am-center">
        <MaskReveal show duration={700}><div className="am-pre">另一边的 Dario Amodei</div></MaskReveal>
        <MaskReveal show delay={500} duration={900}>
          <div className="am-headline">Fortune 的标题更不客气</div>
        </MaskReveal>
        <MaskReveal show delay={1100} duration={900}>
          <div className="am-fortune-quote">"walking back AI jobs apocalypse prophecies"</div>
        </MaskReveal>
        <MaskReveal show delay={1800} duration={700}>
          <div className="am-trans">收回 AI 失业末日预言</div>
        </MaskReveal>
      </div>
    );
  }
  if (step === 1) {
    return (
      <div className="am-scene scene-pad am-center">
        <div className="am-history-wrap">
          <MaskReveal show duration={600}><div className="am-history-label">2025 · 他的"黑历史"</div></MaskReveal>
          <MaskReveal show delay={400} duration={800}>
            <div className="am-history-predict">
              预言 AI 将在五年内消灭多达
              <span className="hero-num am-big">50%</span>
              的初级白领工作
            </div>
          </MaskReveal>
          <MaskReveal show delay={1000} duration={700}>
            <div className="am-history-rate">全球失业率可能冲到 <span className="am-accent">10%-20%</span></div>
          </MaskReveal>
          <div className="am-history-rule rule" />
          <MaskReveal show delay={1500} duration={800}>
            <div className="am-history-huang">
              黄仁勋当面评价：
              <br /><span className="am-accent">"他说的话我几乎全部不同意。"</span>
            </div>
          </MaskReveal>
        </div>
      </div>
    );
  }
  if (step === 2) {
    return (
      <div className="am-scene scene-pad am-center">
        <div className="am-now-wrap">
          <MaskReveal show duration={600}><div className="am-now-label">现在他换了什么说法？</div></MaskReveal>
          <MaskReveal show delay={500} duration={1000}>
            <div className="am-now-quote">
              "如果你自动化了一份工作的 <span className="hero-num am-num-highlight">90%</span>"
            </div>
          </MaskReveal>
          <MaskReveal show delay={1200} duration={900}>
            <div className="am-now-quote2">
              "那每个人就去做剩下的 10%"
              <br />"而这 10% 会膨胀成 <span className="hero-num am-num-highlight">100%</span>"
              <br />"并把生产力放大十倍"
            </div>
          </MaskReveal>
        </div>
      </div>
    );
  }
  if (step === 3) {
    return (
      <div className="am-scene scene-pad am-center">
        <div className="am-jevons-wrap">
          <MaskReveal show duration={700}><div className="am-jevons-pre">有没有一种熟悉的味道？</div></MaskReveal>
          <MaskReveal show delay={500} duration={1100}>
            <h2 className="am-jevons-word">杰文斯悖论</h2>
          </MaskReveal>
          <MaskReveal show delay={900} duration={500}>
            <div className="am-jevons-en">Jevons Paradox</div>
          </MaskReveal>
          <div className="am-jevons-rule rule" />
          <MaskReveal show delay={1300} duration={800}>
            <div className="am-jevons-def">
              当一件事的成本下降
              <br /><span className="am-accent">需求反而会膨胀</span>，而不是萎缩
            </div>
          </MaskReveal>
        </div>
      </div>
    );
  }
  /* Step 4 — Closing: same story, new outfit */
  return (
    <div className="am-scene scene-pad am-center">
      <div className="am-close-wrap">
        <MaskReveal show duration={700}>
          <div className="am-close-from">"AI 要灭掉一半白领"</div>
        </MaskReveal>
        <MaskReveal show delay={500} duration={500}>
          <div className="am-close-arrow">↓</div>
        </MaskReveal>
        <MaskReveal show delay={800} duration={700}>
          <div className="am-close-to">"AI 让每个人生产力翻十倍"</div>
        </MaskReveal>
        <div className="am-close-rule rule" />
        <MaskReveal show delay={1400} duration={900}>
          <div className="am-close-verdict">
            故事的骨架没变
            <br /><span className="am-accent">换了一身更适合上市的衣服</span>
          </div>
        </MaskReveal>
      </div>
    </div>
  );
}
