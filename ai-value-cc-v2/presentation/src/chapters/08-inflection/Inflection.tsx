import type { ChapterStepProps } from "../../registry/types";
import "./Inflection.css";

/**
 * Chapter 8 · inflection — 三个层面的拐点
 * CSS prefix: .in-   ·   3 steps (0–2)   ·   theme: newsroom-v2
 *
 * v2 dynamic signatures per step:
 *   0 — bar-dur (three-layer dashboard + comparison bars)
 *   1 — stagger-gap (narrative shift sequential reveal)
 *   2 — pulse-dur / pulse-scale (tension point on cost curve)
 */
export default function Inflection({ step }: ChapterStepProps) {
  /* ── step 0: 能力层面 — 拐点已到 (bar-dur) ── */
  if (step === 0) {
    return (
      <div className="in-stage in-cap-scene">
        <div className="in-mesh" />
        <span className="in-kicker kicker">三个层面 · 拐点拆开看</span>

        {/* Three-layer dashboard */}
        <div className="in-dashboard">
          <div className="in-layer-row in-layer-active">
            <span className="in-layer-name">能力层面</span>
            <div className="in-layer-track">
              <div className="in-layer-fill in-layer-fill-full" />
            </div>
            <span className="in-layer-status">拐点已到</span>
          </div>
          <div className="in-layer-row">
            <span className="in-layer-name">叙事层面</span>
            <div className="in-layer-track">
              <div className="in-layer-fill in-layer-fill-half" />
            </div>
            <span className="in-layer-status">转折中</span>
          </div>
          <div className="in-layer-row">
            <span className="in-layer-name">经济层面</span>
            <div className="in-layer-track">
              <div className="in-layer-fill in-layer-fill-near" />
            </div>
            <span className="in-layer-status">接近 · 有张力</span>
          </div>
        </div>

        {/* Comparison: 可补足 vs 不可补足 */}
        <div className="in-cap-compare">
          <div className="in-cap-col">
            <span className="in-cap-tag">可被 AI 补足</span>
            <span className="in-cap-num hero-num">95%</span>
            <div className="in-cap-bar-track">
              <div className="in-cap-bar-fill in-cap-bar-able" />
            </div>
            <span className="in-cap-label">编程成功率 · 仅差 5%</span>
          </div>
          <div className="in-cap-col">
            <span className="in-cap-tag in-cap-tag-accent">无法被补足</span>
            <span className="in-cap-num in-cap-num-accent hero-num">2–5×</span>
            <div className="in-cap-bar-track">
              <div className="in-cap-bar-fill in-cap-bar-judge" />
            </div>
            <span className="in-cap-label">专家判断力 · 产出倍数</span>
          </div>
        </div>

        {/* Tim Ferriss note */}
        <div className="in-cap-ferriss">
          <span className="in-cap-ferriss-src label-mono">Tim Ferriss · 自助书自由落体</span>
          <span className="in-cap-ferriss-text">可被总结的知识 → 商业价值正在蒸发</span>
        </div>

        {/* Self-question */}
        <p className="in-question">
          你现在花最多时间精进的那项能力，在 AI 眼里，它属于<em>可以被三秒钟回答</em>，还是<em>需要一个泡了五年的人来判断</em>？
        </p>
      </div>
    );
  }

  /* ── step 1: 叙事层面 — 拐点正在转折 (stagger-gap) ── */
  if (step === 1) {
    return (
      <div className="in-stage in-nar-scene">
        <div className="in-mesh" />
        <span className="in-kicker kicker">三个层面 · 拐点拆开看</span>

        {/* Three-layer dashboard */}
        <div className="in-dashboard">
          <div className="in-layer-row">
            <span className="in-layer-name">能力层面</span>
            <div className="in-layer-track">
              <div className="in-layer-fill in-layer-fill-full" />
            </div>
            <span className="in-layer-status">拐点已到</span>
          </div>
          <div className="in-layer-row in-layer-active">
            <span className="in-layer-name">叙事层面</span>
            <div className="in-layer-track">
              <div className="in-layer-fill in-layer-fill-half" />
            </div>
            <span className="in-layer-status">转折中</span>
          </div>
          <div className="in-layer-row">
            <span className="in-layer-name">经济层面</span>
            <div className="in-layer-track">
              <div className="in-layer-fill in-layer-fill-near" />
            </div>
            <span className="in-layer-status">接近 · 有张力</span>
          </div>
        </div>

        {/* Narrative shift visualization */}
        <div className="in-nar-shift">
          <div className="in-nar-side in-nar-before in-nar-step1">
            <span className="in-nar-tag">旧叙事</span>
            <span className="in-nar-quote">"AI 会替代创作者吗？"</span>
          </div>
          <div className="in-nar-arrow in-nar-step2">
            <span className="in-nar-arrow-glyph">→</span>
            <span className="in-nar-arrow-sub label-mono">Adobe · 16000 人调查</span>
          </div>
          <div className="in-nar-side in-nar-after in-nar-step3">
            <span className="in-nar-tag in-nar-tag-new">新叙事</span>
            <span className="in-nar-quote in-nar-quote-accent">"AI 如何放大你的独特性"</span>
          </div>
        </div>

        {/* Survey scale + core competencies */}
        <div className="in-nar-detail">
          <div className="in-nar-survey in-nar-step4">
            <span className="in-nar-survey-num hero-num">16000</span>
            <span className="in-nar-survey-label label-mono">真实创作者 · 调查表达</span>
          </div>
          <div className="in-nar-core in-nar-step5">
            <span className="in-nar-core-label">Adobe 重新定义核心竞争力</span>
            <div className="in-nar-core-tags">
              <span className="in-nar-core-tag">视角</span>
              <span className="in-nar-core-tag">判断力</span>
              <span className="in-nar-core-tag">品味</span>
            </div>
          </div>
        </div>

        {/* Self-question */}
        <p className="in-question">
          你用来定义自己价值的那套话语，<em>是不是也该更新了</em>？
        </p>
      </div>
    );
  }

  /* ── step 2: 经济层面 — 接近拐点但有反向张力 (pulse) ── */
  return (
    <div className="in-stage in-eco-scene">
      <div className="in-mesh" />
      <span className="in-kicker kicker">三个层面 · 拐点拆开看</span>

      {/* Three-layer dashboard */}
      <div className="in-dashboard">
        <div className="in-layer-row">
          <span className="in-layer-name">能力层面</span>
          <div className="in-layer-track">
            <div className="in-layer-fill in-layer-fill-full" />
          </div>
          <span className="in-layer-status">拐点已到</span>
        </div>
        <div className="in-layer-row">
          <span className="in-layer-name">叙事层面</span>
          <div className="in-layer-track">
            <div className="in-layer-fill in-layer-fill-half" />
          </div>
          <span className="in-layer-status">转折中</span>
        </div>
        <div className="in-layer-row in-layer-active">
          <span className="in-layer-name">经济层面</span>
          <div className="in-layer-track">
            <div className="in-layer-fill in-layer-fill-near" />
          </div>
          <span className="in-layer-status">接近 · 有张力</span>
        </div>
      </div>

      {/* Economic data */}
      <div className="in-eco-data">
        <div className="in-eco-stat">
          <span className="in-eco-num hero-num">1:1.6</span>
          <span className="in-eco-label label-mono">OpenAI · 每赚 1 花 1.6</span>
        </div>
        <div className="in-eco-stat">
          <span className="in-eco-num in-eco-num-accent hero-num">↑</span>
          <span className="in-eco-label label-mono">Anthropic · 季度盈利</span>
        </div>
        <div className="in-eco-stat in-eco-tension">
          <span className="in-eco-num hero-num">$1万亿</span>
          <span className="in-eco-label label-mono">OpenAI IPO · 估值目标</span>
          <span className="in-eco-tension-tag">反向张力 · API 涨价</span>
        </div>
      </div>

      {/* SVG cost curve — direction down, but non-linear */}
      <div className="in-eco-curve">
        <svg className="in-eco-svg" viewBox="0 0 600 170" aria-hidden>
          {/* ideal baseline (dashed) */}
          <line x1="40" y1="30" x2="560" y2="135" className="in-eco-baseline" />
          {/* actual curve with bump */}
          <path d="M 40 30 Q 160 50 280 68 Q 350 75 390 45 Q 470 70 560 135" className="in-eco-actual" />
          {/* tension pulse point on the bump */}
          <circle cx="390" cy="45" r="7" className="in-eco-pulse-pt" />
          {/* labels */}
          <text x="40" y="162" className="in-eco-axis">现在</text>
          <text x="560" y="162" className="in-eco-axis" textAnchor="end">未来</text>
          <text x="390" y="28" className="in-eco-bump-label" textAnchor="middle">反向张力</text>
        </svg>
      </div>

      {/* Conclusion */}
      <p className="in-coda">
        你可以预期工具越来越好用、越来越便宜，但<em>别假设它一定是一路向下的直线</em>。
      </p>
    </div>
  );
}
