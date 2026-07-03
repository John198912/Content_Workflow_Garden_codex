import type { ChapterStepProps } from "../../registry/types";
import "./Protocol.css";

/**
 * Chapter 5 · protocol — 小协议：守住判断权
 * CSS prefix: .qpr-   ·   5 steps   ·   theme: newsroom-v2
 *
 * 设计理念：报纸建议专栏 → 编号社论格式
 */
export default function Protocol({ step }: ChapterStepProps) {
  /* ── step 0: Intro — kicker + headline + 三条规则 ── */
  if (step === 0) {
    return (
      <div className="qpr-stage qpr-intro-scene">
        <div className="qpr-intro-layout">
          <div className="qpr-intro-kicker cascade in">实用建议 · 每次用 AI 前后</div>
          <h1 className="qpr-intro-headline v2-gradient-text in">
            你有没有一个<span className="qpr-accent">小协议</span>
          </h1>
          <p className="qpr-intro-sub in">
            不是以后用不用 AI，而是每次用 AI 前后，帮你守住判断权。
          </p>
          <div className="qpr-intro-rule" />
          <ol className="qpr-intro-list v2-stagger cascade in">
            <li className="qpr-intro-item v2-stagger-item" style={{ "--i": 0 } as React.CSSProperties}>
              <span className="qpr-item-num v2-breathe in">Ⅰ</span>
              <span className="qpr-item-text">先写自己的预判</span>
            </li>
            <li className="qpr-intro-item v2-stagger-item" style={{ "--i": 1 } as React.CSSProperties}>
              <span className="qpr-item-num v2-breathe in">Ⅱ</span>
              <span className="qpr-item-text">让 AI 解释它的不确定</span>
            </li>
            <li className="qpr-intro-item v2-stagger-item" style={{ "--i": 2 } as React.CSSProperties}>
              <span className="qpr-item-num v2-breathe in">Ⅲ</span>
              <span className="qpr-item-text">保留无 AI 练习</span>
            </li>
          </ol>
        </div>
      </div>
    );
  }

  /* ── step 1: Action 01 — 先写自己的预判 ── */
  if (step === 1) {
    return (
      <div className="qpr-stage qpr-action-scene">
        <div className="qpr-action-layout">
          <div className="qpr-action-header cascade in">
            <span className="qpr-action-num">01</span>
            <h2 className="qpr-action-title">先写自己的预判</h2>
          </div>
          <div className="qpr-action-timer v2-glow-breathe in">
            <span className="qpr-timer-value hero-num qpr-num-reveal in">30</span>
            <span className="qpr-timer-unit">秒</span>
            <div className="qpr-timer-pulse" />
          </div>
          <div className="qpr-action-card v2-shimmer v2-trace-outline in">
            <div className="qpr-card-body">
              <p className="qpr-fill-text">
                问 AI 前，先花 30 秒写下自己的判断。<br/>
                哪怕很粗糙也可以。你需要先有一个<span className="qpr-blank">我以为</span>，<br/>
                才知道 AI 改变了你什么。
              </p>
            </div>
          </div>
          <div className="qpr-action-outcomes v2-stagger cascade in" style={{ ["--stagger-gap" as string]: "220ms" }}>
            <div className="qpr-outcome-row v2-stagger-item v2-slide-in in" style={{ "--i": 0, "--slide-x": "-24px", "--slide-rot": "0" } as React.CSSProperties}>
              <span className="qpr-outcome-cond">AI 和你一致</span>
              <span className="qpr-outcome-arrow">→</span>
              <span className="qpr-outcome-result">你是在验证</span>
            </div>
            <div className="qpr-outcome-row v2-stagger-item v2-slide-in in" style={{ "--i": 1, "--slide-x": "-24px", "--slide-rot": "0" } as React.CSSProperties}>
              <span className="qpr-outcome-cond">AI 和你不同</span>
              <span className="qpr-outcome-arrow">→</span>
              <span className="qpr-outcome-result">你是在对话</span>
            </div>
            <div className="qpr-outcome-row v2-stagger-item v2-slide-in in" style={{ "--i": 2, "--slide-x": "-24px", "--slide-rot": "0" } as React.CSSProperties}>
              <span className="qpr-outcome-cond">没有任何预判</span>
              <span className="qpr-outcome-arrow">→</span>
              <span className="qpr-outcome-result qpr-warn">只是把空白交给它填</span>
            </div>
          </div>
        </div>
        <div className="ambient-orbs" />
      </div>
    );
  }

  /* ── step 2: Action 02 — 让 AI 解释它的不确定 ── */
  if (step === 2) {
    return (
      <div className="qpr-stage qpr-action-scene">
        <div className="qpr-action-layout">
          <div className="qpr-action-header cascade in">
            <span className="qpr-action-num">02</span>
            <h2 className="qpr-action-title">让 AI 解释它的不确定</h2>
          </div>
          <div className="qpr-questions cascade in">
            <div className="qpr-question-card v2-glow-breathe in" style={{ ["--i" as string]: "0" }}>
              <span className="qpr-question-mark">?</span>
              <span className="qpr-question-text">这份答案哪里可能错？</span>
              <div className="v2-orbit in" style={{ ["--orbit-size" as string]: "22px", ["--orbit-dot" as string]: "4px" }} />
            </div>
            <div className="qpr-question-card v2-glow-breathe in" style={{ ["--i" as string]: "1" }}>
              <span className="qpr-question-mark">?</span>
              <span className="qpr-question-text">有哪些反对意见？</span>
              <div className="v2-orbit in" style={{ ["--orbit-size" as string]: "22px", ["--orbit-dot" as string]: "4px" }} />
            </div>
            <div className="qpr-question-card v2-glow-breathe in" style={{ ["--i" as string]: "2" }}>
              <span className="qpr-question-mark">?</span>
              <span className="qpr-question-text">如果我是审稿人应该质疑哪三点？</span>
              <div className="v2-orbit in" style={{ ["--orbit-size" as string]: "22px", ["--orbit-dot" as string]: "4px" }} />
            </div>
          </div>
          <blockquote className="qpr-insight v2-gradient-text in">
            AI 最适合做的，不是替你得出结论，<br/>
            而是帮你看见<span className="qpr-accent">结论周围的裂缝</span>。
          </blockquote>
        </div>
      </div>
    );
  }

  /* ── step 3: Action 03 — 保留无 AI 练习 ── */
  if (step === 3) {
    return (
      <div className="qpr-stage qpr-action-scene">
        <div className="v2-mesh in">
        <div className="qpr-action-layout">
          <div className="qpr-action-header cascade in">
            <span className="qpr-action-num">03</span>
            <h2 className="qpr-action-title">保留无 AI 练习</h2>
          </div>
          <p className="qpr-principle v2-breathe in">
            对你身份重要的能力，定期无 AI 完成。<br/>
            <span className="qpr-principle-sub">不是为了吃苦，是为了保留基准线。</span>
          </p>
          <div className="qpr-examples cascade in">
            <div className="qpr-example-card v2-trace-outline in" style={{ "--i": 0 } as React.CSSProperties}>
              <div className="qpr-example-role">创作者</div>
              <div className="qpr-example-action">至少有一部分初稿要自己写</div>
            </div>
            <div className="qpr-example-card v2-trace-outline in" style={{ "--i": 1 } as React.CSSProperties}>
              <div className="qpr-example-role">产品经理</div>
              <div className="qpr-example-action">至少有一部分判断要自己先推</div>
            </div>
            <div className="qpr-example-card v2-trace-outline in" style={{ "--i": 2 } as React.CSSProperties}>
              <div className="qpr-example-role">研究者</div>
              <div className="qpr-example-action">至少有一部分文献要自己读</div>
            </div>
          </div>
        </div>
        </div>
      </div>
    );
  }

  /* ── step 4: 卡住 — 大字社论 ── */
  return (
    <div className="qpr-stage qpr-stuck-scene v2-particles in">
      <div className="v2-mesh in" />
      <div className="ambient-orbs" />
      <div className="qpr-stuck-card v2-glow-border in">
        <div className="qpr-stuck-card-grain" />
        <div className="qpr-stuck-layout">
          <div className="qpr-stuck-kicker cascade in">那个瞬间</div>
          <div className="qpr-stuck-icon-wrap v2-breathe in">
            <svg className="qpr-stuck-icon" viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg">
              <circle cx="60" cy="60" r="56" stroke="currentColor" strokeWidth="3" opacity="0.3" />
              <circle cx="60" cy="60" r="56" stroke="currentColor" strokeWidth="3" className="qpr-stuck-icon-trace" />
              <rect x="42" y="38" width="10" height="44" rx="3" fill="currentColor" />
              <rect x="68" y="38" width="10" height="44" rx="3" fill="currentColor" />
            </svg>
          </div>
          <div className="qpr-stuck-rule qpr-stuck-rule-top v2-glow-breathe in" />
          <h1 className="qpr-stuck-headline v2-gradient-text in">
            <span className="qpr-accent">重要</span>
          </h1>
          <div className="qpr-stuck-rule qpr-stuck-rule-bottom v2-glow-breathe in" />
          <p className="qpr-stuck-body v2-spotlight in">
            那个卡住一会儿，很重要。<br/>
            很多真正属于你的东西，就是在卡住的时候长出来的。
          </p>
          <div className="qpr-stuck-thinking">
            <div className="v2-orbit in" style={{ ["--orbit-size" as string]: "28px", ["--orbit-dot" as string]: "5px", ["--orbit-dur" as string]: "2400ms" }} />
            <span className="qpr-thinking-text cascade in">停一下</span>
          </div>
        </div>
      </div>
    </div>
  );
}
