import type { ChapterStepProps } from "../../registry/types";
import "./Repricing.css";

/**
 * Chapter 6 · repricing — AI 在重新定价
 * CSS prefix: .re-   ·   4 steps (0–3)   ·   theme: newsroom-v2
 *
 * v2 dynamic signatures:
 *   step 0 — stagger-gap (four signals reveal in sequence)
 *   step 1 — gradient-text (core proposition ink→red→ink)
 *   step 2 — trace (comparison frame border draw) + shimmer
 *   step 3 — orbit (leverage fulcrum indicator)
 */
export default function Repricing({ step }: ChapterStepProps) {
  /* ── step 0: four signals — stagger-gap block reveal ── */
  if (step === 0) {
    return (
      <div className="re-stage re-signal-scene">
        <div className="re-mesh" />
        <div className="re-signal-head">
          <span className="kicker">四条信号 · 各自一句话</span>
        </div>
        <div className="re-signal-grid">
          <div className="re-signal-card re-anim-sig1">
            <span className="re-signal-src">Anthropic · 40万次数据</span>
            <span className="re-signal-data hero-num">2–5×</span>
            <p className="re-signal-text">
              编程技能可被 AI 替代，成功率仅差 5%。但领域判断力不可替代，专家产出 2 到 5 倍。
            </p>
          </div>
          <div className="re-signal-card re-anim-sig2">
            <span className="re-signal-src">OpenAI · 泄露财报</span>
            <span className="re-signal-data hero-num">↓</span>
            <p className="re-signal-text">
              烧钱越多，竞争越激烈，你的工具成本越低。但问题是，你拿工具做什么？
            </p>
          </div>
          <div className="re-signal-card re-anim-sig3">
            <span className="re-signal-src">Adobe · 16000人调查</span>
            <span className="re-signal-data hero-num">93%</span>
            <p className="re-signal-text">
              AI 加速起点，93% 更快产出。但人决定终点，81% 认为人工判断至关重要。
            </p>
          </div>
          <div className="re-signal-card re-anim-sig4">
            <span className="re-signal-src">Tim Ferriss · 销量数据</span>
            <span className="re-signal-data re-signal-data-accent hero-num">−26%</span>
            <p className="re-signal-text">
              AI 在吃信息型知识的自助书，暴跌 26%。但吃不了一个人用血写出来的故事。
            </p>
          </div>
        </div>
        <div className="re-signal-converge">
          <span className="re-signal-converge-arrow">↓</span>
          <span className="re-signal-converge-text">同一命题</span>
        </div>
      </div>
    );
  }

  /* ── step 1: core proposition — gradient-text ── */
  if (step === 1) {
    return (
      <div className="re-stage re-thesis-scene">
        <div className="re-mesh" />
        <span className="re-thesis-kicker kicker">核心命题</span>
        <div className="re-thesis-body">
          <div className="re-thesis-half re-thesis-down">
            <span className="re-thesis-arrow re-thesis-arrow-down hero-num">↓</span>
            <span className="re-thesis-label">可被 token 化的知识</span>
            <span className="re-thesis-sub">价值被系统性压低</span>
          </div>
          <div className="re-thesis-half re-thesis-up">
            <span className="re-thesis-arrow re-thesis-arrow-up hero-num">↑</span>
            <span className="re-thesis-label">不可被 token 化的判断力</span>
            <span className="re-thesis-sub">价值被系统性抬升</span>
          </div>
        </div>
        <p className="re-thesis-statement">
          AI 正在系统性地<em>重新定价</em>一切知识
        </p>
      </div>
    );
  }

  /* ── step 2: token-able vs non-token-able — trace border + shimmer ── */
  if (step === 2) {
    return (
      <div className="re-stage re-def-scene">
        <div className="re-mesh" />
        <div className="re-def-frame">
          <div className="re-def-grid">
            <div className="re-def-col re-def-token">
              <span className="re-def-tag">可被 token 化</span>
              <h3 className="re-def-title">信息型知识</h3>
              <p className="re-def-desc">
                可以被总结、被检索、被 AI 在三秒钟给你一个还不错答案的东西
              </p>
              <div className="re-def-examples">
                <span className="re-def-ex">Excel 透视表怎么做</span>
                <span className="re-def-ex">Python 爬虫怎么写</span>
                <span className="re-def-ex">营销漏斗有几个阶段</span>
              </div>
              <p className="re-def-result">200 页书 → 问 AI 一句话</p>
            </div>
            <div className="re-def-col re-def-judge">
              <span className="re-def-tag re-def-tag-accent">不可被 token 化</span>
              <h3 className="re-def-title">判断力</h3>
              <p className="re-def-desc">
                在一个行业里泡了五年十年积累的东西，没法被总结成一段 prompt
              </p>
              <div className="re-def-examples">
                <span className="re-def-ex">踩过的坑</span>
                <span className="re-def-ex">见过的失败模式</span>
                <span className="re-def-ex">肌肉直觉与嗅觉</span>
              </div>
              <p className="re-def-result re-def-result-accent">不是信息，是判断</p>
            </div>
          </div>
        </div>
        <p className="re-def-coda">
          信息可以被 token 化。<em>判断不行。</em>
        </p>
      </div>
    );
  }

  /* ── step 3: leverage + repricing — orbit + counter ── */
  return (
    <div className="re-stage re-lever-scene">
      <div className="re-mesh" />
      <div className="re-lever-head">
        <span className="kicker">杠杆比喻 · 重新定价</span>
        <h2 className="re-lever-title">AI 是杠杆，判断力是支点</h2>
      </div>
      <div className="re-lever-vis">
        <svg className="re-lever-svg" viewBox="0 0 600 180" aria-hidden>
          {/* lever bar — tilted by CSS animation */}
          <line x1="80" y1="120" x2="520" y2="120" className="re-lever-bar" />
          {/* fulcrum triangle */}
          <polygon points="300,120 272,168 328,168" className="re-fulcrum" />
          {/* left end: AI lever (longer arm, getting stronger) */}
          <circle cx="80" cy="120" r="9" className="re-lever-ai" />
          {/* right end: judgment fulcrum (shorter arm, where to pry) */}
          <circle cx="520" cy="120" r="9" className="re-lever-judge" />
        </svg>
        {/* orbit ring spinning around the fulcrum */}
        <div className="re-orbit" />
        <div className="re-lever-labels">
          <div className="re-lever-side re-lever-ai-side">
            <span className="re-lever-name">AI 杠杆</span>
            <span className="re-lever-desc label-mono">越来越强</span>
          </div>
          <div className="re-lever-side re-lever-judge-side">
            <span className="re-lever-name">判断力支点</span>
            <span className="re-lever-desc label-mono">知道往哪撬</span>
          </div>
        </div>
      </div>
      <div className="re-lever-data">
        <div className="re-lever-stat re-anim-d1">
          <span className="re-lever-stat-num hero-num">12</span>
          <span className="re-lever-stat-label">专家动作 → 3200字</span>
        </div>
        <div className="re-lever-stat re-anim-d2">
          <span className="re-lever-stat-num re-lever-stat-num-accent hero-num">5</span>
          <span className="re-lever-stat-label">新手动作 → 600字</span>
        </div>
      </div>
      <p className="re-lever-coda">
        差距不在 AI 的能力，在<em>人的指挥能力</em>。<br />
        有些东西在升值，有些东西在贬值。市场价格已经变了。
      </p>
    </div>
  );
}
