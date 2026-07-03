import type { ChapterStepProps } from "../../registry/types";
import "./Adobe.css";

/* step 0 — six key percentages (single-step overview, not one-by-one) */
const STATS = [
  { pct: 87, label: "AI 加速业务和受众增长" },
  { pct: 93, label: "AI 帮助更快产出内容" },
  { pct: 57, label: "AI 产出需中/大幅编辑" },
  { pct: 81, label: "人工判断对创意质量至关重要" },
  { pct: 85, label: "AI 辅助作品仍反映个人声音" },
  { pct: 58, label: "能与更大团队/工作室竞争" },
];

export default function Adobe({ step }: ChapterStepProps) {
  /* ── step 0: six key percentages ── */
  if (step === 0) {
    return (
      <div className="ad-stage ad-stats-scene">
        <div className="ad-stats-head">
          <span className="kicker ad-anim-fade">ADOBE · 信号三</span>
          <h2 className="ad-stats-title ad-anim-fade-d">2026 创作者工具包报告</h2>
          <span className="label-mono ad-stats-meta ad-anim-fade-d">
            Harris Poll · 16,000+ 创作者 · 8 国 · 2026.05 采集
          </span>
        </div>
        <hr className="rule ad-stats-rule ad-anim-grow" />
        <div className="ad-stats-grid">
          {STATS.map((s, i) => (
            <div className={`ad-stat-cell ad-anim-stat${i + 1}`} key={s.pct}>
              <span className="ad-stat-num hero-num">
                {s.pct}
                <span className="ad-stat-pct">%</span>
              </span>
              <span className="ad-stat-bar-wrap">
                <span
                  className="ad-stat-bar"
                  style={{ width: `${s.pct}%`, animationDelay: `${750 + i * 150}ms` }}
                />
              </span>
              <p className="ad-stat-label">{s.label}</p>
            </div>
          ))}
        </div>
        <div className="ad-stats-foot ad-anim-foot">
          <span className="ad-stats-foot-text">六组数字 · 一个轮廓</span>
        </div>
      </div>
    );
  }

  /* ── step 1: Polner quote ── */
  if (step === 1) {
    return (
      <div className="ad-stage ad-quote-scene">
        <div className="ad-quote-head ad-anim-fade">
          <span className="kicker">Adobe 副总裁 · Mike Polner</span>
        </div>
        <div className="ad-quote-body">
          <p className="ad-quote-lead ad-anim-fade-d">
            随着 AI 辅助内容变得越来越普遍，帮助创作者脱颖而出的品质——
          </p>
          <div className="ad-quote-words">
            <span className="ad-quote-word ad-anim-w1">视角</span>
            <span className="ad-quote-word ad-anim-w2">判断力</span>
            <span className="ad-quote-word ad-anim-w3">品味</span>
          </div>
          <p className="ad-quote-tail ad-anim-fade-d3">正在变得更有价值。</p>
        </div>
        <div className="ad-quote-signal ad-anim-signal">
          <span className="ad-quote-signal-rule" />
          <span className="ad-quote-signal-text">商业信号</span>
          <span className="ad-quote-signal-rule" />
        </div>
      </div>
    );
  }

  /* ── step 2: methodology limitation ── */
  if (step === 2) {
    return (
      <div className="ad-stage ad-method-scene">
        <div className="ad-method-kicker kicker ad-anim-fade">
          方法论限制 · AppleInsider 指出
        </div>
        <div className="ad-method-compare">
          <div className="ad-method-side ad-method-actual ad-anim-side-l">
            <span className="label-mono ad-method-cap">实际调查对象</span>
            <svg viewBox="0 0 120 120" className="ad-ring-sm" aria-hidden>
              <circle cx="60" cy="60" r="40" className="ad-ring-fill-solid" />
            </svg>
            <p className="ad-method-term">社交媒体优先创作者</p>
            <p className="ad-method-sub">social-first creators</p>
          </div>

          <div className="ad-method-arrow ad-anim-arrow">
            <span className="ad-method-arrow-text">口径被放大</span>
            <svg viewBox="0 0 200 40" className="ad-method-arrow-svg" aria-hidden>
              <line x1="4" y1="20" x2="168" y2="20" className="ad-arrow-line" />
              <polyline points="158,8 182,20 158,32" className="ad-arrow-head" />
            </svg>
          </div>

          <div className="ad-method-side ad-method-claimed ad-anim-side-r">
            <span className="label-mono ad-method-cap ad-method-cap-claim">
              Adobe 新闻稿用词
            </span>
            <svg viewBox="0 0 160 160" className="ad-ring-lg" aria-hidden>
              <circle cx="80" cy="80" r="66" className="ad-ring-fill-soft" />
              <circle cx="80" cy="80" r="66" className="ad-ring-stroke-accent" />
            </svg>
            <p className="ad-method-term ad-method-term-claim">创作者</p>
            <p className="ad-method-sub">creatives · 不加限定</p>
          </div>
        </div>
        <p className="ad-method-note ad-anim-note">
          不是数据造假，但传统创意行业的态度可能不同。
        </p>
      </div>
    );
  }

  /* ── step 3: 85% control ── */
  return (
    <div className="ad-stage ad-ctrl-scene">
      <div className="ad-ctrl-head ad-anim-fade">
        <span className="kicker">报告里还有一个数据</span>
      </div>
      <div className="ad-ctrl-body">
        <div className="ad-ctrl-main ad-anim-ctrl-main">
          <div className="ad-ctrl-gauge">
            <svg viewBox="0 0 460 460" className="ad-ctrl-gauge-svg" aria-hidden>
              <circle cx="230" cy="230" r="190" className="ad-gauge-bg" />
              <circle cx="230" cy="230" r="190" className="ad-gauge-fg" />
            </svg>
            <div className="ad-ctrl-gauge-center">
              <span className="ad-ctrl-num hero-num">
                85<span className="ad-ctrl-pct">%</span>
              </span>
            </div>
          </div>
          <p className="ad-ctrl-gauge-label">坚持最终创意决策<br />永远留在创作者手里</p>
        </div>

        <div className="ad-ctrl-side ad-anim-ctrl-side">
          <div className="ad-ctrl-sub">
            <span className="ad-ctrl-sub-num hero-num">
              44<span className="ad-ctrl-sub-pct">%</span>
            </span>
            <p className="ad-ctrl-sub-text">需要随时查看、编辑或撤销</p>
            <span className="ad-ctrl-sub-bar-wrap">
              <span
                className="ad-ctrl-sub-bar"
                style={{ width: "44%", animationDelay: "900ms" }}
              />
            </span>
          </div>
          <div className="ad-ctrl-quote pull-quote ad-anim-quote">
            控制不是采纳的障碍，<br />是采纳的前提。
          </div>
        </div>
      </div>
    </div>
  );
}
