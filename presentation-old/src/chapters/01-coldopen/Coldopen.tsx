import { MaskReveal } from "../../components/MaskReveal";
import type { ChapterStepProps } from "../../registry/types";
import "./Coldopen.css";

export default function ColdopenChapter({ step }: ChapterStepProps) {
  /* Step 0 — Newspaper front page: hero headline + byline */
  if (step === 0) {
    return (
      <div className="co-scene scene-pad">
        <div className="co-masthead">
          <div className="co-masthead-rule rule" />
          <div className="co-masthead-name">
            <img
              className="co-masthead-logo"
              src="/images/logo-avatar.jpg"
              alt="Logo"
            />
            <div className="co-masthead-text">
              <span className="co-masthead-title">Love the player, Love the game.</span>
              <span className="co-masthead-vol">Vol. I · No. 001</span>
            </div>
          </div>
          <div className="co-masthead-rule rule" />
        </div>

        <div className="co-hero-area">
          <div className="co-kicker">
            <MaskReveal show duration={800}>
              <span className="co-kicker-text">今日头条</span>
            </MaskReveal>
          </div>

          <h1 className="co-headline">
            <MaskReveal show duration={1000}>
              <span className="co-hl-line1">AI 能说一切</span>
            </MaskReveal>
            <MaskReveal show delay={500} duration={1000}>
              <span className="co-hl-line2">但不知道<span className="co-accent">说什么</span></span>
            </MaskReveal>
          </h1>

          <div className="co-byline">
            <MaskReveal show delay={1200} duration={700}>
              <span className="co-byline-name">江小马</span>
              <span className="co-byline-sep">·</span>
              <span className="co-byline-role">在迷雾中点过灯的旅人</span>
            </MaskReveal>
          </div>
        </div>

        <div className="co-footer-bar">
          <span className="co-footer-dot" />
          <span>点击舞台任意位置推进</span>
        </div>
      </div>
    );
  }

  /* Step 1 — Mystery setup: "巧合" big reveal */
  if (step === 1) {
    return (
      <div className="co-scene scene-pad co-center">
        <div className="co-mystery-wrap">
          <MaskReveal show duration={900}>
            <div className="co-mystery-label">今天不跟你讲鸡汤</div>
          </MaskReveal>

          <MaskReveal show delay={600} duration={900}>
            <div className="co-mystery-sub">也不给你塞标准答案</div>
          </MaskReveal>

          <div className="co-mystery-divider rule" style={{ opacity: step >= 1 ? 1 : 0 }} />

          <MaskReveal show delay={1400} duration={1000}>
            <div className="co-mystery-cta">
              我们一起看一组
              <span className="co-accent-word">"巧合"</span>
            </div>
          </MaskReveal>

          <MaskReveal show delay={2200} duration={800}>
            <div className="co-mystery-end">然后你自己判断，发生了什么</div>
          </MaskReveal>
        </div>
      </div>
    );
  }

  /* Step 2 — Thesis: 集体改口 */
  if (step === 2) {
    return (
      <div className="co-scene scene-pad co-center">
        <div className="co-thesis-wrap">
          <MaskReveal show duration={800}>
            <div className="co-thesis-pre">当 AI 创始人开始</div>
          </MaskReveal>

          <MaskReveal show delay={500} duration={1100}>
            <h2 className="co-thesis-main">
              集体<span className="co-accent">改口</span>
            </h2>
          </MaskReveal>

          <div className="co-thesis-divider rule" />

          <div className="co-thesis-contrast">
            <MaskReveal show delay={1200} duration={800}>
              <span className="co-thesis-struck">他们改的不是观点</span>
            </MaskReveal>

            <MaskReveal show delay={1800} duration={1000}>
              <span className="co-thesis-real">
                是日历翻到了<span className="co-accent">该改口的那一页</span>
              </span>
            </MaskReveal>
          </div>
        </div>
      </div>
    );
  }

  /* Step 3 — Timeline tease: three dates */
  return (
    <div className="co-scene scene-pad co-center">
      <div className="co-timeline-wrap">
        <MaskReveal show duration={700}>
          <div className="co-tl-pre">不急着下结论。我把时间线摆出来</div>
        </MaskReveal>

        <div className="co-tl-dates">
          <MaskReveal show delay={400} duration={600}>
            <div className="co-tl-date co-tl-date-1">
              <span className="hero-num co-tl-day">22</span>
              <span className="co-tl-month">MAY</span>
            </div>
          </MaskReveal>

          <MaskReveal show delay={800} duration={600}>
            <div className="co-tl-connector">→</div>
          </MaskReveal>

          <MaskReveal show delay={1100} duration={600}>
            <div className="co-tl-date co-tl-date-2">
              <span className="hero-num co-tl-day">26</span>
              <span className="co-tl-month">MAY</span>
            </div>
          </MaskReveal>

          <MaskReveal show delay={1500} duration={600}>
            <div className="co-tl-connector">→</div>
          </MaskReveal>

          <MaskReveal show delay={1800} duration={600}>
            <div className="co-tl-date co-tl-date-3">
              <span className="hero-num co-tl-day">28</span>
              <span className="co-tl-month">MAY</span>
            </div>
          </MaskReveal>
        </div>

        <MaskReveal show delay={2600} duration={800}>
          <div className="co-tl-verdict">
            你感受一下这个
            <span className="co-accent-word">"巧合"</span>
            有多巧
          </div>
        </MaskReveal>
      </div>
    </div>
  );
}
