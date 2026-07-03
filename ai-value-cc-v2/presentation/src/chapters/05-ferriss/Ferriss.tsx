import type { ChapterStepProps } from "../../registry/types";
import "./Ferriss.css";

/**
 * Chapter 5 · ferriss — 自由落体的书
 * CSS prefix: .fe-   ·   4 steps (0–3)   ·   theme: newsroom-v2
 */
export default function Ferriss({ step }: ChapterStepProps) {
  /* ── step 0: freefall chart 2022→2026 — SVG self-drawing line ── */
  if (step === 0) {
    return (
      <div className="fe-stage fe-fall-scene">
        <div className="fe-mesh" />
        <div className="fe-fall-head">
          <span className="kicker fe-fall-kicker">Tim Ferriss · 2026.06.12</span>
          <h2 className="fe-fall-title">五本书的印刷销量，自由落体</h2>
        </div>
        <div className="fe-fall-chart-wrap">
          <svg className="fe-fall-svg" viewBox="0 0 1000 400">
            {/* baseline at 100% */}
            <line x1="100" y1="50" x2="900" y2="50" className="fe-fall-baseline" />
            {/* bottom axis */}
            <line x1="100" y1="350" x2="900" y2="350" className="fe-fall-axis" />
            {/* filled area under curve */}
            <path
              d="M 100 50 L 300 65 L 500 89 L 700 188 L 900 221 L 900 350 L 100 350 Z"
              className="fe-fall-area"
            />
            {/* self-drawing decline line */}
            <path
              d="M 100 50 L 300 65 L 500 89 L 700 188 L 900 221"
              className="fe-fall-line"
            />
            {/* data points */}
            <circle cx="100" cy="50" r="7" className="fe-fall-point fe-fall-pt0" />
            <circle cx="300" cy="65" r="7" className="fe-fall-point fe-fall-pt1" />
            <circle cx="500" cy="89" r="7" className="fe-fall-point fe-fall-pt2" />
            <circle cx="700" cy="188" r="7" className="fe-fall-point fe-fall-pt3" />
            <circle cx="900" cy="221" r="10" className="fe-fall-point fe-fall-pt-accent fe-fall-pt4" />
            {/* decline rate labels */}
            <text x="100" y="38" className="fe-fall-pct fe-fall-lbl0">基线</text>
            <text x="300" y="53" className="fe-fall-pct fe-fall-lbl1">-5%</text>
            <text x="500" y="77" className="fe-fall-pct fe-fall-lbl2">-13%</text>
            <text x="700" y="176" className="fe-fall-pct fe-fall-pct-accent fe-fall-lbl3">-46%</text>
            <text x="900" y="209" className="fe-fall-pct fe-fall-pct-accent fe-fall-lbl4">-57%</text>
            {/* year labels */}
            <text x="100" y="380" className="fe-fall-year fe-fall-yr0">2022</text>
            <text x="300" y="380" className="fe-fall-year fe-fall-yr1">2023</text>
            <text x="500" y="380" className="fe-fall-year fe-fall-yr2">2024</text>
            <text x="700" y="380" className="fe-fall-year fe-fall-yr3">2025</text>
            <text x="900" y="380" className="fe-fall-year fe-fall-yr4">2026</text>
          </svg>
        </div>
        <div className="fe-fall-callout">
          <span className="fe-fall-callout-num hero-num">-80%</span>
          <span className="fe-fall-callout-text">若全年保持此速 · 较 2022 年少卖约 80%</span>
        </div>
      </div>
    );
  }

  /* ── step 1: -80% hero + agent quote + industry data bars ── */
  if (step === 1) {
    return (
      <div className="fe-stage fe-drop-scene">
        <div className="fe-mesh" />
        <div className="fe-drop-hero-block fe-drop-anim1">
          <span className="fe-drop-kicker">若全年保持此速度</span>
          <span className="fe-drop-hero-num hero-num">-80%</span>
          <span className="fe-drop-hero-sub">较 2022 年少卖的印刷本</span>
        </div>
        <div className="fe-drop-quote fe-drop-anim2">
          <p className="fe-drop-quote-text">"唯一真正改变的因素是 AI 的加速。"</p>
          <span className="fe-drop-quote-src label-mono">— 经纪人 · 从业数十年</span>
        </div>
        <div className="fe-drop-table fe-drop-anim3">
          <span className="fe-drop-table-head">2026 Q1 行业数据 · BookScan</span>
          <div className="fe-drop-row">
            <span className="fe-drop-cat">成人非虚构</span>
            <div
              className="fe-drop-bar"
              style={{ "--bar-w": "90px" } as React.CSSProperties}
            />
            <span className="fe-drop-val">-9%</span>
          </div>
          <div className="fe-drop-row fe-drop-row-accent">
            <span className="fe-drop-cat">自助类</span>
            <div
              className="fe-drop-bar fe-drop-bar-worst"
              style={{ "--bar-w": "263px" } as React.CSSProperties}
            />
            <span className="fe-drop-val fe-drop-val-accent">-26.3%</span>
          </div>
          <span className="fe-drop-note">
            16 个子类别中跌幅最大 · 仅手工艺 &amp; 宗教在增长
          </span>
        </div>
      </div>
    );
  }

  /* ── step 2: book = lookup table / decision tree ── */
  if (step === 2) {
    return (
      <div className="fe-stage fe-vs-scene">
        <div className="fe-mesh" />
        <div className="fe-vs-head">
          <span className="kicker fe-vs-kicker">Ferriss 的关键区分</span>
          <h2 className="fe-vs-title">
            书 = <em>查找表</em> + <em>决策树</em>
          </h2>
        </div>
        <div className="fe-vs-split">
          <div className="fe-vs-side fe-vs-anim1">
            <span className="fe-vs-year">2019</span>
            <span className="fe-vs-label">书</span>
            <span className="fe-vs-best">最好的接口</span>
            <div className="fe-vs-attrs">
              <span className="fe-vs-attr">608 页</span>
              <span className="fe-vs-attr">数小时阅读</span>
              <span className="fe-vs-attr">通用方案</span>
            </div>
            <div
              className="fe-vs-time-bar fe-vs-time-book"
              style={{ "--bar-w": "360px" } as React.CSSProperties}
            />
          </div>
          <div className="fe-vs-divider" />
          <div className="fe-vs-side fe-vs-anim2">
            <span className="fe-vs-year">2026</span>
            <span className="fe-vs-label">聊天机器人</span>
            <span className="fe-vs-best fe-vs-best-accent">最好的接口</span>
            <div className="fe-vs-attrs">
              <span className="fe-vs-attr">读过你的书 + 几千本</span>
              <span className="fe-vs-attr">15 秒回答</span>
              <span className="fe-vs-attr">个性化方案 · 免费</span>
            </div>
            <div
              className="fe-vs-time-bar fe-vs-time-bot"
              style={{ "--bar-w": "15px" } as React.CSSProperties}
            />
          </div>
        </div>
        <p className="fe-vs-foot fe-vs-anim3">
          2019 年最好的接口是书，2026 年最好的接口是免费聊天机器人。
        </p>
      </div>
    );
  }

  /* ── step 3: transformation market — spotlight + gradient text ── */
  return (
    <div className="fe-stage fe-mkt-scene">
      <div className="fe-mesh" />
      <div className="fe-mkt-spotlight" />
      <div className="fe-mkt-inner">
        <div className="fe-mkt-story fe-mkt-anim1">
          <span className="fe-mkt-story-label">2010 · 书出版后</span>
          <p className="fe-mkt-story-text">
            朋友发短信：<em>"太忙了，发几条要点？"</em> 他发了。结果是
            <em>零人执行</em>。而沿着精心设计路径阅读的读者中，数千人减掉了 100 多磅。
          </p>
        </div>
        <p className="fe-mkt-insight fe-mkt-anim2">
          书的秘密在于顺序、逻辑排列，加上深刻的个人故事。<br />
          <span className="fe-mkt-insight-accent">信息是免费的，但转化不是。</span>
        </p>
        <p className="fe-mkt-quote fe-mkt-anim3">
          信息市场在坍塌进聊天框。但转型市场——一个人对你讲述他流过血的故事——变得越小、越怪、越有趣。
        </p>
      </div>
    </div>
  );
}
