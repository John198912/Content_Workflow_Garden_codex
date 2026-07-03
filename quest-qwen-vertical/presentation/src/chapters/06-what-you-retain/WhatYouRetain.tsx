import type { ChapterStepProps } from "../../registry/types";
import "./WhatYouRetain.css";

/**
 * Chapter 6 · what-you-retain — 你保留什么
 * CSS prefix: .qwr-   ·   4 steps   ·   theme: newsroom-v2
 *
 * 设计理念：报纸长篇散文 → 沉思社论收尾
 */
export default function WhatYouRetain({ step }: ChapterStepProps) {
  /* ── step 0: 细度 — 不是所有能力都值得保留 ── */
  if (step === 0) {
    return (
      <div className="qwr-stage qwr-nuance-scene">
        <div className="qwr-nuance-layout">
          <div className="qwr-nuance-kicker cascade in">更深的问题</div>
          <h1 className="qwr-nuance-headline v2-gradient-text in">
            不是所有能力<br/>都值得保留
          </h1>
          <div className="qwr-nuance-rule" />
          <div className="qwr-mollick v2-trace-outline cascade in">
            <div className="qwr-mollick-name v2-breathe in">Mollick</div>
            <div className="qwr-mollick-tags">
              <span className="qwr-tag v2-breathe in" style={{ ["--i" as string]: "0" }}>不记电话号码</span>
              <span className="qwr-tag v2-breathe in" style={{ ["--i" as string]: "1" }}>不手写草书</span>
              <span className="qwr-tag v2-breathe in" style={{ ["--i" as string]: "2" }}>日常计算交给计算器</span>
            </div>
            <div className="qwr-mollick-verdict" style={{ ["--i" as string]: "3" }}>
              他接受很多认知投降
            </div>
          </div>
          <div className="qwr-nuance-question v2-glow-breathe in">
            真正难的是判断：<span className="qwr-accent">哪些可以交，哪些不能交？</span>
          </div>
        </div>
      </div>
    );
  }

  /* ── step 1: 三个问题 — 判断框架 ── */
  if (step === 1) {
    return (
      <div className="qwr-stage qwr-questions-scene">
        <div className="qwr-questions-layout">
          <div className="qwr-q-kicker v2-glow-breathe cascade in" style={{ ["--pulse-dur" as string]: "3500ms", ["--glow-blur" as string]: "8px" }}>判断框架 · 三个问题</div>
          <ol className="qwr-q-list v2-stagger cascade in" style={{ ["--stagger-gap" as string]: "200ms" }}>
            <li className="qwr-q-item v2-stagger-item v2-trace-outline in" style={{ "--i": 0 } as React.CSSProperties}>
              <span className="qwr-q-num hero-num qwr-num-stagger in" style={{ ["--i" as string]: "0" }}>1</span>
              <span className="qwr-q-text">没有 AI 我还能做这件事吗？</span>
            </li>
            <li className="qwr-q-item v2-stagger-item v2-trace-outline in" style={{ "--i": 1 } as React.CSSProperties}>
              <span className="qwr-q-num hero-num qwr-num-stagger in" style={{ ["--i" as string]: "1" }}>2</span>
              <span className="qwr-q-text">这个能力对我的身份重要吗？</span>
            </li>
            <li className="qwr-q-item v2-stagger-item v2-trace-outline in" style={{ "--i": 2 } as React.CSSProperties}>
              <span className="qwr-q-num hero-num qwr-num-stagger in" style={{ ["--i" as string]: "2" }}>3</span>
              <span className="qwr-q-text">我放弃它，得到了什么？</span>
            </li>
          </ol>
          <div className="qwr-contrast v2-glow-border cascade in">
            <div className="qwr-contrast-col qwr-col-ok v2-ripple in" style={{ ["--i" as string]: "0" }}>
              <div className="qwr-contrast-label">纯任务</div>
              <div className="qwr-contrast-example">记电话号码</div>
              <div className="qwr-contrast-verdict qwr-ok v2-breathe in" style={{ ["--pulse-dur" as string]: "4000ms", ["--pulse-scale" as string]: "1.02" }}>放弃没关系</div>
            </div>
            <div className="qwr-contrast-divider" />
            <div className="qwr-contrast-col qwr-col-identity v2-ripple in" style={{ ["--i" as string]: "1" }}>
              <div className="qwr-contrast-label">身份相关</div>
              <div className="qwr-contrast-example">
                写作初稿 · 判断选题 · 理解一个人的痛苦 · 决定走什么路
              </div>
              <div className="qwr-contrast-verdict qwr-important v2-breathe in" style={{ ["--pulse-dur" as string]: "3800ms", ["--pulse-scale" as string]: "1.02" }}>
                这些东西会<span className="qwr-accent v2-gradient-text in">塑造你是谁</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  /* ── step 2: 大字引用 — AI 能说一切 ── */
  if (step === 2) {
    return (
      <div className="qwr-stage qwr-quote-scene">
        <div className="ambient-orbs" />
        <div className="qwr-quote-layout">
          <div className="qwr-quote-mark v2-breathe in">“</div>
          <h2 className="qwr-quote-headline v2-gradient-text in">
            AI 能说一切<br/>
            但不知道<span className="qwr-accent">什么值得说</span>
          </h2>
          <div className="qwr-quote-attr in">
            你知道。
          </div>
          <div className="qwr-quote-rule" />
          <p className="qwr-quote-body v2-spotlight in">
            AI 时代最稀缺的，不是会不会调用模型。<br/>
            真正稀缺的是，你还能不能在模型给出答案之前，<br/>
            听见自己内心那个还没成形的判断。
          </p>
        </div>
      </div>
    );
  }

  /* ── step 3: 终章 — 方向盘还在你手里 ── */
  return (
    <div className="qwr-stage qwr-finale-scene v2-particles v2-scene-in">
      <div className="v2-mesh in" />
      <div className="ambient-orbs" />
      <div className="qwr-finale-layout">
        <div className="qwr-finale-wheel-wrap v2-breathe in">
          <svg className="qwr-finale-wheel" viewBox="0 0 140 140" fill="none" xmlns="http://www.w3.org/2000/svg">
            <circle cx="70" cy="70" r="64" stroke="currentColor" strokeWidth="2.5" opacity="0.2" />
            <circle cx="70" cy="70" r="64" stroke="currentColor" strokeWidth="2.5" className="qwr-wheel-trace" />
            <circle cx="70" cy="70" r="48" stroke="currentColor" strokeWidth="2" opacity="0.15" />
            <circle cx="70" cy="70" r="48" stroke="currentColor" strokeWidth="2" className="qwr-wheel-trace-inner" />
            <circle cx="70" cy="70" r="10" fill="currentColor" opacity="0.3" />
            <path d="M70 22 L70 6" stroke="currentColor" strokeWidth="3" strokeLinecap="round" className="qwr-wheel-spoke" />
            <path d="M70 134 L70 118" stroke="currentColor" strokeWidth="3" strokeLinecap="round" className="qwr-wheel-spoke" />
            <path d="M22 70 L6 70" stroke="currentColor" strokeWidth="3" strokeLinecap="round" className="qwr-wheel-spoke" />
            <path d="M134 70 L118 70" stroke="currentColor" strokeWidth="3" strokeLinecap="round" className="qwr-wheel-spoke" />
          </svg>
        </div>
        <h1 className="qwr-finale-headline v2-gradient-text in">
          方向盘<br/>
          还在<span className="qwr-accent">你手里</span>
        </h1>
        <div className="qwr-finale-rule" />
        <div className="qwr-finale-coda v2-slide-in cascade in">
          <p className="qwr-coda-line" style={{ ["--i" as string]: "0" }}>
            你选择交出什么，也是在选择保留什么。
          </p>
          <p className="qwr-coda-line qwr-coda-final" style={{ ["--i" as string]: "1" }}>
            而你保留的东西，最后会变成你。
          </p>
        </div>
      </div>
    </div>
  );
}
