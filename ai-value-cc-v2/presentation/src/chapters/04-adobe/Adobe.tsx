import type { ChapterStepProps } from "../../registry/types";
import "./Adobe.css";

/**
 * Chapter 4 · adobe — 16000人的调查
 * CSS prefix: .ad-   ·   4 steps (0–3)   ·   theme: newsroom-v2
 *
 * v2 dynamic signatures:
 *   step 0 — block-stagger (column reveal) + bar (percentage growth)
 *   step 1 — shimmer (warm light sweep) + gradient-text (三词渐变)
 *   step 2 — trace (SVG arrow draw) + scale-amplify (口径放大)
 *   step 3 — bar (control growth) + fade-slide (equation flow)
 */
export default function Adobe({ step }: ChapterStepProps) {
  /* ── step 0: six key percentages — staggered reveal + bar growth ── */
  if (step === 0) {
    return (
      <div className="ad-stage ad-data-scene">
        <div className="ad-mesh" />
        <div className="ad-data-head">
          <span className="kicker">信号三 · Adobe 2026 创作者工具包报告</span>
          <h2 className="ad-data-title">16000 名创作者的六个数字</h2>
          <span className="ad-data-sub label-mono">Harris Poll · 8 国 · 2026.05 采集</span>
        </div>
        <div className="ad-data-grid">
          <div className="ad-data-cell ad-anim1">
            <span className="ad-data-pct hero-num">87%</span>
            <div className="ad-data-bar-wrap">
              <div className="ad-data-bar" style={{ "--bar-w": "87%" } as React.CSSProperties} />
            </div>
            <span className="ad-data-label">AI 加速业务和受众增长</span>
          </div>
          <div className="ad-data-cell ad-anim2">
            <span className="ad-data-pct hero-num">93%</span>
            <div className="ad-data-bar-wrap">
              <div className="ad-data-bar" style={{ "--bar-w": "93%" } as React.CSSProperties} />
            </div>
            <span className="ad-data-label">AI 帮助更快产出内容</span>
          </div>
          <div className="ad-data-cell ad-anim3">
            <span className="ad-data-pct ad-data-pct-accent hero-num">57%</span>
            <div className="ad-data-bar-wrap">
              <div className="ad-data-bar ad-data-bar-accent" style={{ "--bar-w": "57%" } as React.CSSProperties} />
            </div>
            <span className="ad-data-label">AI 产出需中度或大幅编辑才能发布</span>
          </div>
          <div className="ad-data-cell ad-anim4">
            <span className="ad-data-pct hero-num">81%</span>
            <div className="ad-data-bar-wrap">
              <div className="ad-data-bar" style={{ "--bar-w": "81%" } as React.CSSProperties} />
            </div>
            <span className="ad-data-label">人工判断对创意质量至关重要</span>
          </div>
          <div className="ad-data-cell ad-anim5">
            <span className="ad-data-pct hero-num">85%</span>
            <div className="ad-data-bar-wrap">
              <div className="ad-data-bar" style={{ "--bar-w": "85%" } as React.CSSProperties} />
            </div>
            <span className="ad-data-label">AI 辅助作品仍反映个人独特声音</span>
          </div>
          <div className="ad-data-cell ad-anim6">
            <span className="ad-data-pct hero-num">58%</span>
            <div className="ad-data-bar-wrap">
              <div className="ad-data-bar" style={{ "--bar-w": "58%" } as React.CSSProperties} />
            </div>
            <span className="ad-data-label">感到能与更大团队或工作室竞争</span>
          </div>
        </div>
      </div>
    );
  }

  /* ── step 1: Mike Polner quote — shimmer + gradient-text ── */
  if (step === 1) {
    return (
      <div className="ad-stage ad-quote-scene">
        <div className="ad-mesh" />
        <div className="ad-quote-shimmer" />
        <div className="ad-quote-inner">
          <span className="ad-quote-kicker kicker">Adobe 副总裁 Mike Polner</span>
          <blockquote className="ad-quote-body">
            <p>帮助创作者脱颖而出的品质——</p>
            <p className="ad-quote-trio">
              <em className="ad-quote-word ad-word1">视角</em>
              <span className="ad-quote-sep">·</span>
              <em className="ad-quote-word ad-word2">判断力</em>
              <span className="ad-quote-sep">·</span>
              <em className="ad-quote-word ad-word3">品味</em>
            </p>
            <p>正在变得更有价值</p>
          </blockquote>
          <p className="ad-quote-coda">
            从全球最大创意软件公司高管嘴里说出来，分量不一样。<br />
            这不是哲学家的推断，是<em className="ad-quote-signal">商业信号</em>。
          </p>
        </div>
      </div>
    );
  }

  /* ── step 2: methodology limitation — SVG arrow + scale-amplify ── */
  if (step === 2) {
    return (
      <div className="ad-stage ad-limit-scene">
        <div className="ad-mesh" />
        <div className="ad-limit-head">
          <span className="kicker">方法论限制</span>
          <h2 className="ad-limit-title">统计口径被放大了</h2>
        </div>
        <div className="ad-limit-flow">
          <div className="ad-limit-box ad-anim-l1">
            <span className="ad-limit-tag label-mono">调查实际样本</span>
            <span className="ad-limit-term">社交媒体优先创作者</span>
            <span className="ad-limit-note">social-first creators</span>
          </div>
          <div className="ad-limit-arrow">
            <span className="ad-limit-arrow-text">口径放大</span>
            <svg className="ad-limit-arrow-svg" viewBox="0 0 120 24" aria-hidden>
              <line x1="0" y1="12" x2="100" y2="12" className="ad-arrow-line" />
              <path d="M90 4 L110 12 L90 20" className="ad-arrow-head" />
            </svg>
          </div>
          <div className="ad-limit-box ad-anim-l3">
            <span className="ad-limit-tag ad-limit-tag-accent label-mono">新闻稿表述</span>
            <span className="ad-limit-term ad-limit-term-big">创作者</span>
            <span className="ad-limit-note">不加限定</span>
          </div>
        </div>
        <p className="ad-limit-coda">
          不是数据造假，但传统创意行业的态度可能不同。
        </p>
      </div>
    );
  }

  /* ── step 3: 85% control — bar growth + equation flow ── */
  return (
    <div className="ad-stage ad-ctrl-scene">
      <div className="ad-mesh" />
      <div className="ad-ctrl-head">
        <span className="kicker">控制权</span>
        <h2 className="ad-ctrl-title">控制不是采纳的障碍，是采纳的前提</h2>
      </div>
      <div className="ad-ctrl-stats">
        <div className="ad-ctrl-cell ad-ctrl-anim1">
          <span className="ad-ctrl-pct hero-num">85%</span>
          <span className="ad-ctrl-label">坚持最终创意决策留在创作者手里</span>
          <div className="ad-ctrl-bar-wrap">
            <div className="ad-ctrl-bar" style={{ "--bar-w": "85%" } as React.CSSProperties} />
          </div>
        </div>
        <div className="ad-ctrl-cell ad-ctrl-anim2">
          <span className="ad-ctrl-pct hero-num">44%</span>
          <span className="ad-ctrl-label">要求可以随时查看、编辑或撤销</span>
          <div className="ad-ctrl-bar-wrap">
            <div className="ad-ctrl-bar ad-ctrl-bar-accent" style={{ "--bar-w": "44%" } as React.CSSProperties} />
          </div>
        </div>
      </div>
      <div className="ad-ctrl-equation">
        <span className="ad-ctrl-eq-text">不是抗拒自动化</span>
        <span className="ad-ctrl-eq-arrow">→</span>
        <span className="ad-ctrl-eq-text">是要求控制权</span>
        <span className="ad-ctrl-eq-arrow">→</span>
        <span className="ad-ctrl-eq-result"><em>采纳的前提</em></span>
      </div>
    </div>
  );
}
