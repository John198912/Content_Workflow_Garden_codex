import { MaskReveal } from "../../components/MaskReveal";
import type { ChapterStepProps } from "../../registry/types";
import "./Timeline.css";

export default function TimelineChapter({ step }: ChapterStepProps) {
  /* Step 0 — Intro: "把日期摆出来" */
  if (step === 0) {
    return (
      <div className="tl-scene scene-pad tl-center">
        <MaskReveal show duration={900}>
          <div className="tl-intro-label">四天时间</div>
        </MaskReveal>
        <MaskReveal show delay={500} duration={900}>
          <div className="tl-intro-sub">决定了一场"改口"</div>
        </MaskReveal>
        <MaskReveal show delay={1100} duration={700}>
          <div className="tl-intro-hint">把日期并排放在一起，整件事的味道就变了</div>
        </MaskReveal>
      </div>
    );
  }

  /* Step 1 — May 22: OpenAI S-1 */
  if (step === 1) {
    return (
      <div className="tl-scene scene-pad tl-center">
        <div className="tl-event-card">
          <MaskReveal show duration={600}>
            <div className="tl-event-date">
              <span className="hero-num tl-event-day">22</span>
              <span className="tl-event-month">MAY 2026</span>
            </div>
          </MaskReveal>
          <div className="tl-event-rule rule" />
          <MaskReveal show delay={400} duration={800}>
            <div className="tl-event-title">OpenAI 秘密提交 S-1</div>
          </MaskReveal>
          <MaskReveal show delay={900} duration={700}>
            <div className="tl-event-detail">
              IPO 招股书草稿 · 目标 9-11 月上市
              <br />
              <span className="tl-event-firm">高盛 + 摩根士丹利 承销</span>
            </div>
          </MaskReveal>
          <MaskReveal show delay={1500} duration={600}>
            <div className="tl-event-tag">SEC FILING · CONFIDENTIAL</div>
          </MaskReveal>
        </div>
      </div>
    );
  }

  /* Step 2 — May 26: Altman admits wrong */
  if (step === 2) {
    return (
      <div className="tl-scene scene-pad tl-center">
        <div className="tl-event-card tl-event-card-accent">
          <MaskReveal show duration={600}>
            <div className="tl-event-date">
              <span className="hero-num tl-event-day tl-accent-num">26</span>
              <span className="tl-event-month">MAY 2026</span>
            </div>
          </MaskReveal>
          <div className="tl-event-rule rule" />
          <MaskReveal show delay={400} duration={800}>
            <div className="tl-event-title">Sam Altman 当众认错</div>
          </MaskReveal>
          <MaskReveal show delay={900} duration={700}>
            <div className="tl-event-detail">
              悉尼 · 公开演讲
              <br />
              <span className="tl-event-quote">"I'm delighted to be wrong about this."</span>
            </div>
          </MaskReveal>
          <MaskReveal show delay={1500} duration={600}>
            <div className="tl-event-tag tl-tag-accent">S-1 提交后第 4 天</div>
          </MaskReveal>
        </div>
      </div>
    );
  }

  /* Step 3 — May 28: Anthropic $65B */
  if (step === 3) {
    return (
      <div className="tl-scene scene-pad tl-center">
        <div className="tl-event-card">
          <MaskReveal show duration={600}>
            <div className="tl-event-date">
              <span className="hero-num tl-event-day">28</span>
              <span className="tl-event-month">MAY 2026</span>
            </div>
          </MaskReveal>
          <div className="tl-event-rule rule" />
          <MaskReveal show delay={400} duration={800}>
            <div className="tl-event-title">Anthropic H 轮融资</div>
          </MaskReveal>
          <MaskReveal show delay={800} duration={800}>
            <div className="tl-event-numbers">
              <span className="hero-num tl-big-num">$650 亿</span>
              <span className="tl-num-label">融资额</span>
            </div>
          </MaskReveal>
          <MaskReveal show delay={1400} duration={700}>
            <div className="tl-event-numbers">
              <span className="hero-num tl-big-num">$9650 亿</span>
              <span className="tl-num-label">投后估值 · 逼近万亿</span>
            </div>
          </MaskReveal>
          <MaskReveal show delay={2000} duration={600}>
            <div className="tl-event-tag">首次反超 OpenAI · 全球最高估值 AI 公司</div>
          </MaskReveal>
        </div>
      </div>
    );
  }

  /* Step 4 — The 4-day connection + conclusion */
  return (
    <div className="tl-scene scene-pad tl-center">
      <div className="tl-connection-wrap">
        <MaskReveal show duration={700}>
          <div className="tl-conn-label">S-1 提交</div>
        </MaskReveal>
        <MaskReveal show delay={400} duration={600}>
          <div className="tl-conn-arrow">
            <span className="hero-num tl-conn-num">4</span>
            <span className="tl-conn-unit">天</span>
          </div>
        </MaskReveal>
        <MaskReveal show delay={800} duration={700}>
          <div className="tl-conn-label tl-conn-label-accent">公开认错</div>
        </MaskReveal>

        <div className="tl-conn-rule rule" />

        <MaskReveal show delay={1400} duration={900}>
          <div className="tl-conn-verdict">
            这不是阴谋论
            <br />
            <span className="tl-accent">这是商业的基本物理</span>
          </div>
        </MaskReveal>
        <MaskReveal show delay={2200} duration={800}>
          <div className="tl-conn-sub">
            当你要把公司卖给公开市场，故事的角度必须变
          </div>
        </MaskReveal>
      </div>
    </div>
  );
}
