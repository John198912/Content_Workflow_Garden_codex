import type { ChapterStepProps } from "../../registry/types";
import "./Ferriss.css";

export default function Ferriss({ step }: ChapterStepProps) {
  /* ── step 0: sales freefall curve ── */
  if (step === 0) {
    return (
      <div className="fe-stage fe-fall-scene">
        <div className="fe-fall-left fe-anim-rise">
          <span className="kicker fe-fall-kicker">
            Tim Ferriss · 6月12日 · BookScan 印刷销量
          </span>
          <div className="fe-fall-hero">
            <span className="hero-num fe-fall-num">−57%</span>
            <span className="fe-fall-sub">2026 年化销量下降</span>
          </div>
          <p className="label-mono fe-fall-src">
            五本书全部 #1 NYT / WSJ 畅销书
          </p>
        </div>

        <div className="fe-fall-chart fe-anim-chart-in">
          <svg viewBox="0 0 880 380" className="fe-chart-svg" aria-hidden>
            {/* baseline grid */}
            <line x1="60" y1="30" x2="840" y2="30" className="fe-grid-line" />
            <line x1="60" y1="30" x2="60" y2="350" className="fe-grid-line" />

            {/* ChatGPT launch marker */}
            <line
              x1="170"
              y1="20"
              x2="170"
              y2="350"
              className="fe-cgpt-line"
            />
            <text x="176" y="18" className="fe-cgpt-label">
              ChatGPT 上线 · 2022.11
            </text>

            {/* area fill under the curve */}
            <path
              d="M 80,30 L 260,57 L 440,99 L 620,275 L 800,334 L 800,350 L 80,350 Z"
              className="fe-chart-area"
            />

            {/* the decline polyline */}
            <polyline
              points="80,30 260,57 440,99 620,275 800,334"
              className="fe-chart-line"
            />

            {/* data points */}
            <circle cx="80" cy="30" r="6" className="fe-chart-dot fe-dot-base" />
            <circle cx="260" cy="57" r="6" className="fe-chart-dot" />
            <circle cx="440" cy="99" r="6" className="fe-chart-dot" />
            <circle cx="620" cy="275" r="6" className="fe-chart-dot fe-dot-warn" />
            <circle cx="800" cy="334" r="9" className="fe-chart-dot fe-dot-crit" />

            {/* year labels */}
            <text x="80" y="372" textAnchor="middle" className="fe-year-label">2022</text>
            <text x="80" y="22" textAnchor="middle" className="fe-val-label">基线</text>
            <text x="260" y="372" textAnchor="middle" className="fe-year-label">2023</text>
            <text x="260" y="49" textAnchor="middle" className="fe-val-label">−5%</text>
            <text x="440" y="372" textAnchor="middle" className="fe-year-label">2024</text>
            <text x="440" y="91" textAnchor="middle" className="fe-val-label">−13%</text>
            <text x="620" y="372" textAnchor="middle" className="fe-year-label">2025</text>
            <text x="620" y="267" textAnchor="middle" className="fe-val-label fe-val-warn">−46%</text>
            <text x="800" y="372" textAnchor="middle" className="fe-year-label">2026</text>
            <text x="800" y="320" textAnchor="middle" className="fe-val-label fe-val-crit">−57%</text>
          </svg>
        </div>
      </div>
    );
  }

  /* ── step 1: -80% prediction + industry data ── */
  if (step === 1) {
    const bars = [
      { label: "自助类", sub: "self-help", value: -26.3, w: 300, dir: "neg", worst: true },
      { label: "成人非虚构", sub: "adult non-fiction", value: -9, w: 103, dir: "neg" },
      { label: "手工艺 / 爱好", sub: "crafts & hobbies", value: 9.6, w: 110, dir: "pos" },
      { label: "宗教", sub: "religion", value: 1.6, w: 18, dir: "pos" },
    ];

    return (
      <div className="fe-stage fe-ind-scene">
        <div className="fe-ind-left fe-anim-rise">
          <span className="kicker fe-ind-kicker">全年预测</span>
          <div className="fe-ind-hero">
            <span className="hero-num fe-ind-num">−80%</span>
            <span className="fe-ind-sub">比 2022 少卖的印刷本</span>
          </div>
          <div className="fe-ind-quote fe-anim-fade-d2">
            <span className="fe-quote-mark">"</span>
            <p className="fe-ind-quote-text">
              唯一真正改变的因素，是 AI 的加速。
            </p>
            <span className="label-mono fe-quote-src">
              — Ferriss 经纪人 · 从业数十年
            </span>
          </div>
        </div>

        <div className="fe-ind-right fe-anim-chart-in">
          <div className="fe-ind-chart-head">
            <span className="kicker">行业数据 · Publishers Weekly · 2026 Q1</span>
            <span className="label-mono fe-chart-note">16 个子类别</span>
          </div>
          <hr className="rule fe-ind-rule fe-anim-grow" />
          <div className="fe-bars">
            {bars.map((b, i) => (
              <div
                key={b.label}
                className={`fe-bar-row ${b.worst ? "fe-bar-worst" : ""}`}
                style={{ animationDelay: `${300 + i * 180}ms` }}
              >
                <div className="fe-bar-labels">
                  <span className="fe-bar-name">{b.label}</span>
                  <span className="fe-bar-en">{b.sub}</span>
                </div>
                <div className="fe-bar-track">
                  <div className="fe-bar-center" />
                  <div
                    className={`fe-bar-fill fe-bar-${b.dir} fe-anim-bar-${i}`}
                    style={{ width: `${b.w}px` }}
                  />
                </div>
                <span
                  className={`fe-bar-val fe-val-${b.dir === "neg" ? "down" : "up"}`}
                >
                  {b.value > 0 ? "+" : ""}
                  {b.value}%
                </span>
              </div>
            ))}
          </div>
          <p className="label-mono fe-ind-foot">
            自助类为 16 个子类别中跌幅最大
          </p>
        </div>
      </div>
    );
  }

  /* ── step 2: book vs chatbot ── */
  if (step === 2) {
    return (
      <div className="fe-stage fe-vs-scene">
        <div className="fe-vs-head fe-anim-fade">
          <span className="kicker">接口变迁 · Ferriss 的关键区分</span>
        </div>

        <div className="fe-vs-body">
          {/* 2019 — book */}
          <div className="fe-vs-panel fe-vs-left fe-anim-panel-l">
            <span className="fe-vs-year">2019</span>
            <svg viewBox="0 0 120 120" className="fe-vs-icon" aria-hidden>
              <rect x="22" y="16" width="72" height="88" rx="2" className="fe-icon-book" />
              <line x1="60" y1="16" x2="60" y2="104" className="fe-icon-spine" />
              <line x1="34" y1="36" x2="52" y2="36" className="fe-icon-text" />
              <line x1="34" y1="46" x2="52" y2="46" className="fe-icon-text" />
              <line x1="34" y1="56" x2="48" y2="56" className="fe-icon-text" />
              <line x1="68" y1="36" x2="84" y2="36" className="fe-icon-text" />
              <line x1="68" y1="46" x2="84" y2="46" className="fe-icon-text" />
              <line x1="68" y1="56" x2="80" y2="56" className="fe-icon-text" />
            </svg>
            <p className="fe-vs-title">书</p>
            <p className="fe-vs-desc">最好的接口</p>
            <div className="fe-vs-tags">
              <span className="fe-vs-tag">查找表</span>
              <span className="fe-vs-tag">决策树</span>
            </div>
          </div>

          {/* arrow */}
          <div className="fe-vs-arrow fe-anim-arrow">
            <span className="fe-vs-arrow-label label-mono">7 年</span>
            <svg viewBox="0 0 200 40" className="fe-arrow-svg" aria-hidden>
              <line x1="10" y1="20" x2="170" y2="20" className="fe-arrow-line" />
              <path d="M 160,8 L 190,20 L 160,32" className="fe-arrow-head" />
            </svg>
          </div>

          {/* 2026 — chatbot */}
          <div className="fe-vs-panel fe-vs-right fe-anim-panel-r">
            <span className="fe-vs-year fe-vs-year-accent">2026</span>
            <svg viewBox="0 0 120 120" className="fe-vs-icon" aria-hidden>
              <path
                d="M 16,24 Q 16,12 28,12 L 92,12 Q 104,12 104,24 L 104,68 Q 104,80 92,80 L 52,80 L 32,96 L 38,80 L 28,80 Q 16,80 16,68 Z"
                className="fe-icon-bubble"
              />
              <circle cx="40" cy="46" r="4" className="fe-icon-dot" />
              <circle cx="60" cy="46" r="4" className="fe-icon-dot" />
              <circle cx="80" cy="46" r="4" className="fe-icon-dot" />
            </svg>
            <p className="fe-vs-title fe-vs-title-accent">免费聊天机器人</p>
            <p className="fe-vs-desc">最好的接口</p>
            <div className="fe-vs-tags">
              <span className="fe-vs-tag fe-vs-tag-accent">15 秒个性化方案</span>
            </div>
            <p className="fe-vs-note fe-anim-fade-d3">
              它读过你的书和几千本其他书
            </p>
          </div>
        </div>
      </div>
    );
  }

  /* ── step 3: transformation market pull-quote ── */
  return (
    <div className="fe-stage fe-quote-scene">
      {/* story annotation */}
      <div className="fe-quote-story fe-anim-story-in">
        <div className="fe-story-item fe-story-left">
          <span className="fe-story-num hero-num">608</span>
          <span className="fe-story-unit">页</span>
        </div>
        <span className="fe-story-arrow">→</span>
        <div className="fe-story-item fe-story-mid">
          <span className="fe-story-label">发要点</span>
        </div>
        <span className="fe-story-arrow">→</span>
        <div className="fe-story-item fe-story-end">
          <span className="fe-story-result">零人执行</span>
        </div>
        <span className="fe-story-sep">/</span>
        <div className="fe-story-item fe-story-alt">
          <span className="fe-story-label">沿路径阅读</span>
          <span className="fe-story-alt-val">数千人减 100+ 磅</span>
        </div>
      </div>

      <div className="fe-quote-main fe-anim-quote-in">
        <span className="fe-quote-open">"</span>
        <p className="pull-quote fe-quote-text">
          信息市场在坍塌进聊天框。
          <br />
          但转型市场——一个人对你讲述他流过血的故事——变得越
          <em className="fe-em">小</em>、越
          <em className="fe-em">怪</em>、越
          <em className="fe-em">有趣</em>。
        </p>
      </div>

      <div className="fe-quote-foot fe-anim-fade-d3">
        <span className="fe-foot-key">信息是免费的</span>
        <span className="fe-foot-sep">·</span>
        <span className="fe-foot-key fe-foot-accent">但转化不是</span>
      </div>
    </div>
  );
}
