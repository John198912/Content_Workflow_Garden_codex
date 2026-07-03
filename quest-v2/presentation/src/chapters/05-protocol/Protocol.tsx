import type { ChapterStepProps } from "../../registry/types";
import "./Protocol.css";

/**
 * Chapter 5 · protocol — 30 秒认知协议
 * CSS prefix: .pr-   ·   5 steps (0–4)   ·   theme: indigo-porcelain
 */
export default function Protocol({ step }: ChapterStepProps) {
  /* ── step 0: 需要一个小协议 ── */
  if (step === 0) {
    return (
      <div className="pr-stage pr-intro-scene">
        <div className="pr-intro-layout">
          <div className="pr-intro-eyebrow">问题变得具体了</div>
          <h2 className="pr-intro-title in">
            你有没有一个<br />
            <span className="pr-intro-emph">小协议</span>
          </h2>
          <div className="pr-intro-sub in">
            帮你在每次用 AI 前后，守住判断权
          </div>
          <div className="pr-intro-steps in">
            <div className="pr-step-preview">01 · 先写自己的预判</div>
            <div className="pr-step-preview">02 · 让 AI 解释不确定</div>
            <div className="pr-step-preview">03 · 保留无 AI 练习</div>
          </div>
        </div>
      </div>
    );
  }

  /* ── step 1: 第一 — 先写预判 ── */
  if (step === 1) {
    return (
      <div className="pr-stage pr-step1-scene">
        <div className="pr-step1-layout">
          <div className="pr-action-num in">01</div>
          <h3 className="pr-action-title in">先写自己的预判</h3>
          <div className="pr-step1-timer in">
            <span className="pr-timer-num hero-num">30</span>
            <span className="pr-timer-unit">秒</span>
          </div>
          <div className="pr-step1-card in">
            <div className="pr-card-label">你的预判 · 哪怕粗糙</div>
            <div className="pr-card-text">
              "我以为这个方案的关键在<span className="pr-blank">_____</span>，
              风险可能在<span className="pr-blank">_____</span>，
              我倾向于<span className="pr-blank">_____</span>。"
            </div>
          </div>
          <div className="pr-step1-outcomes in">
            <div className="pr-outcome">
              <span className="pr-outcome-cond">AI 和你一致</span>
              <span className="pr-outcome-arrow">→</span>
              <span className="pr-outcome-result">你在验证</span>
            </div>
            <div className="pr-outcome">
              <span className="pr-outcome-cond">AI 和你不同</span>
              <span className="pr-outcome-arrow">→</span>
              <span className="pr-outcome-result">你在对话</span>
            </div>
            <div className="pr-outcome pr-outcome-warn">
              <span className="pr-outcome-cond">没有预判</span>
              <span className="pr-outcome-arrow">→</span>
              <span className="pr-outcome-result">把空白交给它填</span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  /* ── step 2: 第二 — 让 AI 解释不确定 ── */
  if (step === 2) {
    return (
      <div className="pr-stage pr-step2-scene">
        <div className="pr-step2-layout">
          <div className="pr-action-num in">02</div>
          <h3 className="pr-action-title in">让 AI 解释它的不确定</h3>
          <div className="pr-step2-questions in">
            <div className="pr-q-card" style={{ ["--i" as string]: "0" }}>
              <span className="pr-q-mark">?</span>
              <span className="pr-q-text">这份答案哪里可能错？</span>
            </div>
            <div className="pr-q-card" style={{ ["--i" as string]: "1" }}>
              <span className="pr-q-mark">?</span>
              <span className="pr-q-text">有哪些反对意见？</span>
            </div>
            <div className="pr-q-card" style={{ ["--i" as string]: "2" }}>
              <span className="pr-q-mark">?</span>
              <span className="pr-q-text">如果我是审稿人，应该质疑哪三点？</span>
            </div>
          </div>
          <div className="pr-step2-insight in">
            AI 最适合做的，不是替你得出结论，<br />
            而是<span className="pr-insight-emph">帮你看见结论周围的裂缝</span>。
          </div>
        </div>
      </div>
    );
  }

  /* ── step 3: 第三 — 保留无 AI 练习 ── */
  if (step === 3) {
    return (
      <div className="pr-stage pr-step3-scene">
        <div className="pr-step3-layout">
          <div className="pr-action-num in">03</div>
          <h3 className="pr-action-title in">保留无 AI 练习</h3>
          <div className="pr-step3-principle in">
            对你身份重要的能力，定期无 AI 完成。<br />
            <span className="pr-principle-sub">不是为了吃苦，是为了保留基准线。</span>
          </div>
          <div className="pr-step3-examples in">
            <div className="pr-ex-card" style={{ ["--i" as string]: "0" }}>
              <div className="pr-ex-role">创作者</div>
              <div className="pr-ex-action">至少一部分初稿自己写</div>
            </div>
            <div className="pr-ex-card" style={{ ["--i" as string]: "1" }}>
              <div className="pr-ex-role">产品经理</div>
              <div className="pr-ex-action">至少一部分判断自己先推</div>
            </div>
            <div className="pr-ex-card" style={{ ["--i" as string]: "2" }}>
              <div className="pr-ex-role">学生</div>
              <div className="pr-ex-action">至少一部分题目自己卡住一会</div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  /* ── step 4: 卡住一会儿很重要 ── */
  return (
    <div className="pr-stage pr-stuck-scene">
      <div className="pr-stuck-layout">
        <div className="pr-stuck-eyebrow">那个卡住一会儿</div>
        <h2 className="pr-stuck-title in">
          很<span className="pr-stuck-emph">重要</span>
        </h2>
        <div className="pr-stuck-sub in">
          很多真正属于你的东西，<br />
          就是在卡住的时候长出来的。
        </div>
      </div>
    </div>
  );
}
