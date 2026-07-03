import { MaskReveal } from "../../components/MaskReveal";
import type { ChapterStepProps } from "../../registry/types";
import "./SignalsTimFerriss.css";

/** SVG line chart showing book sales decline */
function SalesDeclineChart() {
  const data = [
    { year: "2022", y: 180, label: "基线" },
    { year: "2023", y: 171, label: "-5%" },
    { year: "2024", y: 157, label: "-13%" },
    { year: "2025", y: 97, label: "-46%" },
    { year: "2026E", y: 77, label: "-57%" },
  ];
  const points = data.map((d, i) => `${50 + i * 95},${d.y}`).join(" ");
  return (
    <svg className="stf-chart" viewBox="0 0 450 240" preserveAspectRatio="xMidYMid meet">
      <line x1="50" y1="200" x2="430" y2="200" stroke="var(--rule)" strokeWidth="1" />
      <polyline points={points} fill="none" stroke="var(--accent)" strokeWidth="3" strokeLinecap="round" />
      {data.map((d, i) => (
        <g key={i}>
          <circle cx={50 + i * 95} cy={d.y} r="5" fill="var(--surface)" stroke="var(--accent)" strokeWidth="2" />
          <text x={50 + i * 95} y={d.y - 12} textAnchor="middle" className="stf-chart-label">{d.label}</text>
          <text x={50 + i * 95} y="220" textAnchor="middle" className="stf-chart-year">{d.year}</text>
        </g>
      ))}
      <text x="240" y="30" textAnchor="middle" className="stf-chart-title">Tim Ferriss 五本畅销书印刷销量</text>
    </svg>
  );
}

function PWStats() {
  return (
    <div className="stf-pw-grid">
      <div className="stf-pw-card stf-pw-bad">
        <span className="stf-pw-pct">-26.3%</span>
        <span className="stf-pw-label">自助类 · 16类中最大跌幅</span>
      </div>
      <div className="stf-pw-card">
        <span className="stf-pw-pct">-9%</span>
        <span className="stf-pw-label">成人非虚构整体</span>
      </div>
      <div className="stf-pw-card stf-pw-good">
        <span className="stf-pw-pct">+9.6%</span>
        <span className="stf-pw-label">手工艺/爱好/游戏</span>
      </div>
    </div>
  );
}

export default function SignalsTimFerriss({ step }: ChapterStepProps) {
  /* Step 0 — intro */
  if (step === 0) {
    return (
      <div className="stf-scene">
        <header className="stf-masthead">
          <span className="stf-banner">Tim Ferriss Blog</span>
          <span className="stf-date">2026-06-12</span>
        </header>
        <hr className="rule" />
        <div className="stf-hero">
          <div className="stf-books-row">
            {["The 4-Hour Workweek", "The 4-Hour Body", "The 4-Hour Chef", "Tools of Titans", "Tribe of Mentors"].map((b, i) => (
              <div key={i} className="stf-book-spine" style={{ animationDelay: `${i * 120}ms` }}>
                <span className="stf-book-title">{b}</span>
                <span className="stf-book-badge">#1 NYT/WSJ</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  /* Step 1 — decline chart */
  if (step === 1) {
    return (
      <div className="stf-scene">
        <header className="stf-masthead">
          <span className="stf-kicker">SALES DECLINE</span>
        </header>
        <hr className="rule" />
        <SalesDeclineChart />
        <p className="stf-note">2025下半年全格式销量比上半年下降约45%。经纪人：唯一真正改变的因素是AI的加速。</p>
      </div>
    );
  }

  /* Step 2 — industry data */
  if (step === 2) {
    return (
      <div className="stf-scene">
        <header className="stf-masthead">
          <span className="stf-kicker">INDUSTRY</span>
        </header>
        <hr className="rule" />
        <h2 className="stf-h">
          <MaskReveal show duration={900}>
            <span>行业数据同样惨淡</span>
          </MaskReveal>
        </h2>
        <PWStats />
        <p className="stf-note">Publishers Weekly 2026 Q1</p>
      </div>
    );
  }

  /* Step 3 — lookup table / decision tree */
  if (step === 3) {
    return (
      <div className="stf-scene">
        <div className="stf-dual">
          <div className="stf-dual-left">
            <span className="stf-dual-year">2019</span>
            <span className="stf-dual-icon">📖</span>
            <span className="stf-dual-label">最好的接口是书</span>
          </div>
          <div className="stf-dual-arrow">
            <svg viewBox="0 0 60 40" className="stf-arrow-svg">
              <line x1="0" y1="20" x2="50" y2="20" stroke="var(--accent)" strokeWidth="3" />
              <polygon points="50,20 38,14 38,26" fill="var(--accent)" />
            </svg>
          </div>
          <div className="stf-dual-right">
            <span className="stf-dual-year">2026</span>
            <span className="stf-dual-icon">🤖</span>
            <span className="stf-dual-label">最好的接口是免费聊天机器人</span>
          </div>
        </div>
        <p className="stf-note stf-center">
          书=查找表+决策树。《4-Hour Body》是"怎么减脂？"的查询工具。
        </p>
      </div>
    );
  }

  /* Step 4 — the story */
  if (step === 4) {
    return (
      <div className="stf-scene">
        <div className="stf-story-split">
          <div className="stf-story-side stf-story-fail">
            <span className="stf-story-icon">📱</span>
            <span className="stf-story-head">发几条要点</span>
            <span className="stf-story-result">零人执行</span>
            <span className="stf-story-desc">朋友说太忙读不了608页</span>
          </div>
          <div className="stf-story-vs">VS</div>
          <div className="stf-story-side stf-story-win">
            <span className="stf-story-icon">📖</span>
            <span className="stf-story-head">读608页</span>
            <span className="stf-story-result">数千人减100+磅</span>
            <span className="stf-story-desc">沿精心设计的路径阅读</span>
          </div>
        </div>
        <p className="stf-note stf-center stf-accent-text">
          信息是免费的。转化不是。
        </p>
      </div>
    );
  }

  /* Step 5 — the quote */
  if (step === 5) {
    return (
      <div className="stf-scene stf-quote-scene">
        <div className="stf-quote-block">
          <h2 className="stf-quote-h">
            <MaskReveal show duration={1400}>
              <span>"信息市场在坍塌进聊天框。</span>
            </MaskReveal>
            <br />
            <MaskReveal show delay={600} duration={1400}>
              <span className="stf-accent-text">但转型市场——</span>
            </MaskReveal>
            <br />
            <MaskReveal show delay={1000} duration={1400}>
              <span>变得越小、越怪、越有趣。"</span>
            </MaskReveal>
          </h2>
          <div className="stf-quote-byline">
            <span>— Tim Ferriss</span>
            <span className="stf-seth-confirm">Seth Godin: "看到同样数据"</span>
          </div>
        </div>
      </div>
    );
  }

  /* Step 6 — transition: four signals merge */
  return (
    <div className="stf-scene stf-merge-scene">
      <div className="stf-merge-block">
        <div className="stf-four-dots">
          <span className="stf-dot stf-dot-1" />
          <span className="stf-dot stf-dot-2" />
          <span className="stf-dot stf-dot-3" />
          <span className="stf-dot stf-dot-4" />
        </div>
        <h2 className="stf-merge-h">
          <MaskReveal show duration={1000}>
            <span>四条信号，放在一起看</span>
          </MaskReveal>
        </h2>
        <p className="stf-merge-sub">
          Anthropic · OpenAI · Adobe · Tim Ferriss
        </p>
      </div>
    </div>
  );
}
