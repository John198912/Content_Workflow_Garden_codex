import type { ChapterStepProps } from "../../registry/types";
import "./WhatYouRetain.css";

/**
 * Chapter 6 · what-you-retain — 保留的东西变成你
 * CSS prefix: .wr-   ·   4 steps (0–3)   ·   theme: indigo-porcelain
 */
export default function WhatYouRetain({ step }: ChapterStepProps) {
  /* ── step 0: 不是所有能力都值得保留 ── */
  if (step === 0) {
    return (
      <div className="wr-stage wr-nuance-scene">
        <div className="wr-nuance-layout">
          <div className="wr-nuance-eyebrow">更深的问题</div>
          <h2 className="wr-nuance-title in">
            不是所有能力<br />都值得保留
          </h2>
          <div className="wr-mollick in">
            <div className="wr-mollick-name">Mollick 自己也承认</div>
            <div className="wr-mollick-list">
              <div className="wr-mollick-item">不再记电话号码</div>
              <div className="wr-mollick-item">不需要手写草书</div>
              <div className="wr-mollick-item">日常计算交给计算器</div>
            </div>
            <div className="wr-mollick-verdict">他接受这些认知投降</div>
          </div>
          <div className="wr-nuance-question in">
            真正难的是判断：<br />
            <span className="wr-nuance-emph">哪些可以交，哪些不能交？</span>
          </div>
        </div>
      </div>
    );
  }

  /* ── step 1: 三个问题 ── */
  if (step === 1) {
    return (
      <div className="wr-stage wr-three-q-scene">
        <div className="wr-three-q-layout">
          <div className="wr-tq-eyebrow">判断框架 · 三个问题</div>
          <div className="wr-tq-list">
            <div className="wr-tq-item in" style={{ ["--i" as string]: "0" }}>
              <div className="wr-tq-num hero-num">1</div>
              <div className="wr-tq-text">没有 AI，我还能做这件事吗？</div>
            </div>
            <div className="wr-tq-item in" style={{ ["--i" as string]: "1" }}>
              <div className="wr-tq-num hero-num">2</div>
              <div className="wr-tq-text">这个能力对我的身份重要吗？</div>
            </div>
            <div className="wr-tq-item in" style={{ ["--i" as string]: "2" }}>
              <div className="wr-tq-num hero-num">3</div>
              <div className="wr-tq-text">我放弃它，得到了什么？</div>
            </div>
          </div>
          <div className="wr-tq-contrast in">
            <div className="wr-tq-c-left">
              <div className="wr-tq-c-label">记电话号码</div>
              <div className="wr-tq-c-verdict wr-tq-c-ok">放弃没关系</div>
            </div>
            <div className="wr-tq-c-divider" />
            <div className="wr-tq-c-right">
              <div className="wr-tq-c-label">写作初稿 · 判断选题 · 理解痛苦 · 决定人生方向</div>
              <div className="wr-tq-c-verdict wr-tq-c-warn">会塑造你是谁</div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  /* ── step 2: AI 能说一切，但不知道什么值得说 ── */
  if (step === 2) {
    return (
      <div className="wr-stage wr-quote-scene">
        <div className="wr-quote-layout">
          <div className="wr-quote-mark">"</div>
          <h2 className="wr-quote-main in">
            AI 能说一切<br />
            但不知道<span className="wr-quote-emph">什么值得说</span>
          </h2>
          <div className="wr-quote-attribution in">你知道。</div>
          <div className="wr-quote-sub in">
            AI 时代最稀缺的，不是会不会调用模型。<br />
            真正稀缺的是，你还能不能在模型给出答案之前，<br />
            听见自己内心那个还没成形的判断。
          </div>
        </div>
      </div>
    );
  }

  /* ── step 3: 方向盘收尾 ── */
  return (
    <div className="wr-stage wr-finale-scene">
      <div className="wr-finale-layout">
        <div className="wr-finale-timer in">
          <span className="wr-timer-num hero-num">30</span>
          <span className="wr-timer-unit">秒</span>
        </div>
        <h2 className="wr-finale-title in">
          方向盘<br />
          <span className="wr-finale-emph">还在你手里</span>
        </h2>
        <div className="wr-finale-coda in">
          <p>你选择交出什么，也是在选择保留什么。</p>
          <p className="wr-coda-final">而你保留的东西，最后会变成你。</p>
        </div>
      </div>
    </div>
  );
}
