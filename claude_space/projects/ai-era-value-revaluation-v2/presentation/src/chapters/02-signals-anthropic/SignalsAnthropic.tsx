import { MaskReveal } from "../../components/MaskReveal";
import type { ChapterStepProps } from "../../registry/types";
import "./SignalsAnthropic.css";

/** SVG bar chart showing expert vs novice comparison */
function ExpertVsNoviceChart() {
  return (
    <svg className="sa-bar-chart" viewBox="0 0 500 220" preserveAspectRatio="xMidYMid meet">
      <text x="0" y="180" className="sa-chart-label">新手</text>
      <rect x="70" y="100" width="160" height="80" className="sa-bar sa-bar-novice" rx="0" />
      <text x="150" y="95" className="sa-bar-val">5次动作</text>
      <text x="150" y="200" className="sa-bar-sub">600字</text>
      <text x="300" y="180" className="sa-chart-label">专家</text>
      <rect x="330" y="40" width="160" height="140" className="sa-bar sa-bar-expert" rx="0" />
      <text x="410" y="35" className="sa-bar-val">12次动作</text>
      <text x="410" y="200" className="sa-bar-sub">3,200字</text>
      <text x="250" y="20" className="sa-chart-title" textAnchor="middle">产出差距2-5倍</text>
    </svg>
  );
}

/** SVG pie chart for human vs AI decision split */
function DecisionPieChart() {
  return (
    <svg className="sa-pie" viewBox="0 0 220 220">
      <circle cx="110" cy="110" r="90" fill="none" stroke="var(--accent)" strokeWidth="54"
        strokeDasharray="396 170" strokeDashoffset="0" transform="rotate(-90 110 110)" />
      <circle cx="110" cy="110" r="90" fill="none" stroke="var(--text-mute)" strokeWidth="54"
        strokeDasharray="170 396" strokeDashoffset="-396" transform="rotate(-90 110 110)" />
      <text x="110" y="105" textAnchor="middle" className="sa-pie-pct">70%</text>
      <text x="110" y="125" textAnchor="middle" className="sa-pie-label">人·规划</text>
      <text x="110" y="100" textAnchor="middle" className="sa-pie-sub">vs 80% AI·执行</text>
    </svg>
  );
}

/** Data cards for structural changes */
function StructuralChanges() {
  const changes = [
    { label: "调试时间", from: "33%", to: "19%", delta: "-42%", color: "var(--accent)" },
    { label: "写作+数据分析", from: "10%", to: "20%", delta: "翻倍", color: "#2a6e3f" },
    { label: "任务价值", from: "基线", to: "+27%", delta: "↑", color: "#2a6e3f" },
  ];
  return (
    <div className="sa-changes">
      {changes.map((c, i) => (
        <div key={i} className="sa-change-card card" style={{ animationDelay: `${i * 250}ms` }}>
          <span className="sa-change-label">{c.label}</span>
          <div className="sa-change-bar-track">
            <div className="sa-change-bar-fill" style={{
              width: c.delta.startsWith("-") ? "45%" : c.delta === "翻倍" ? "100%" : "80%",
              background: c.color,
            }} />
          </div>
          <span className="sa-change-delta" style={{ color: c.color }}>{c.delta}</span>
        </div>
      ))}
    </div>
  );
}

export default function SignalsAnthropic({ step }: ChapterStepProps) {
  /* Step 0 — paper intro */
  if (step === 0) {
    return (
      <div className="sa-scene">
        <header className="sa-masthead">
          <span className="sa-banner">Anthropic Economics Paper</span>
          <span className="sa-date">2026-06-16</span>
        </header>
        <hr className="rule" />
        <div className="sa-hero-block">
          <div className="sa-hero-num hero-num">400,000</div>
          <h2 className="sa-hero-title">
            <MaskReveal show duration={1000}>
              <span>次Claude Code会话</span>
            </MaskReveal>
          </h2>
          <div className="sa-hero-meta">
            <span>23.5万用户</span>
            <span className="sa-meta-divider">·</span>
            <span>横跨7个月</span>
            <span className="sa-meta-divider">·</span>
            <span>2025年10月—2026年4月</span>
          </div>
          <p className="sa-hero-note">
            作者团队五位经济学家。致谢名单含前白宫经济顾问委员会高级经济学家Anton Korinek。
          </p>
        </div>
      </div>
    );
  }

  /* Step 1 — first layer: expert vs novice */
  if (step === 1) {
    return (
      <div className="sa-scene">
        <header className="sa-masthead">
          <span className="sa-kicker">第一层发现</span>
        </header>
        <hr className="rule" />
        <div className="sa-layer-body">
          <h2 className="sa-layer-h">
            <MaskReveal show duration={900}>
              <span>专家的AI杠杆远超新手</span>
            </MaskReveal>
          </h2>
          <ExpertVsNoviceChart />
          <p className="sa-stat-note">
            统计显著：每提高一个专业度等级，输出增加<span className="sa-accent-text">13%</span>（p &lt; 0.001）。所有模式、所有任务区间系统性成立。
          </p>
        </div>
      </div>
    );
  }

  /* Step 2 — bar chart: 30% vs 26% */
  if (step === 2) {
    return (
      <div className="sa-scene">
        <header className="sa-masthead">
          <span className="sa-kicker">第二层发现</span>
        </header>
        <hr className="rule" />
        <div className="sa-layer-body">
          <h2 className="sa-layer-h">
            <MaskReveal show duration={900}>
              <span>职业背景的差距远比你想象的小</span>
            </MaskReveal>
          </h2>
          <div className="sa-compare-bars">
            <div className="sa-compare-item">
              <div className="sa-compare-bar sa-bar-software" style={{ height: "180px" }}>
                <span className="sa-compare-val">30%</span>
              </div>
              <span className="sa-compare-label">软件职业</span>
            </div>
            <div className="sa-compare-gap">
              <span className="sa-gap-text">仅差<br/>5%</span>
            </div>
            <div className="sa-compare-item">
              <div className="sa-compare-bar sa-bar-nontech" style={{ height: "155px" }}>
                <span className="sa-compare-val">26%</span>
              </div>
              <span className="sa-compare-label">非软件职业</span>
            </div>
          </div>
          <p className="sa-stat-note">
            宽松定义下差距仅<span className="sa-accent-text">1个百分点</span>。十大职业群体无一离软件工程师超过7个百分点。
          </p>
        </div>
      </div>
    );
  }

  /* Step 3 — surprise finding: managers */
  if (step === 3) {
    return (
      <div className="sa-scene">
        <header className="sa-masthead">
          <span className="sa-kicker">第三层发现</span>
        </header>
        <hr className="rule" />
        <div className="sa-layer-body sa-surprise">
          <h2 className="sa-layer-h">
            <MaskReveal show duration={1000}>
              <span>管理者的已验证成功率</span>
            </MaskReveal>
          </h2>
          <div className="sa-surprise-box">
            <span className="sa-surprise-label">略高于</span>
            <span className="sa-surprise-target">软件工程师</span>
          </div>
          <p className="sa-stat-note sa-quote-note">
            "may reflect management skills that transfer to directing an agent"
          </p>
        </div>
      </div>
    );
  }

  /* Step 4 — pie chart */
  if (step === 4) {
    return (
      <div className="sa-scene">
        <header className="sa-masthead">
          <span className="sa-kicker">人机分工</span>
        </header>
        <hr className="rule" />
        <div className="sa-split-layout">
          <DecisionPieChart />
          <div className="sa-split-text">
            <h2 className="sa-layer-h">
              <MaskReveal show duration={900}>
                <span>人决定造什么</span>
              </MaskReveal>
            </h2>
            <h2 className="sa-layer-h sa-muted">
              <MaskReveal show delay={400} duration={900}>
                <span>AI决定怎么造</span>
              </MaskReveal>
            </h2>
            <p className="sa-quote">
              "people decide what to build, and the agent decides how to build it"
            </p>
          </div>
        </div>
      </div>
    );
  }

  /* Step 5 — structural changes */
  if (step === 5) {
    return (
      <div className="sa-scene">
        <header className="sa-masthead">
          <span className="sa-kicker">7个月的结构性变化</span>
        </header>
        <hr className="rule" />
        <div className="sa-layer-body">
          <StructuralChanges />
        </div>
      </div>
    );
  }

  /* Step 6 — warning */
  if (step === 6) {
    return (
      <div className="sa-scene sa-warn-scene">
        <div className="sa-warn-block">
          <div className="sa-warn-stripe" />
          <h2 className="sa-warn-h">
            <MaskReveal show duration={1200}>
              <span>"如果专业知识的回报开始下降…"</span>
            </MaskReveal>
          </h2>
          <p className="sa-warn-sub">
            研究团队自述：这是当前快照，不是永久规律。<br />
            这个"如果"——结尾会回来。
          </p>
        </div>
      </div>
    );
  }

  /* Step 7 — transition: OpenAI signals */
  return (
    <div className="sa-scene sa-next-scene">
      <div className="sa-next-block">
        <div className="sa-kicker">NEXT</div>
        <h2 className="sa-next-h">
          <MaskReveal show duration={900}>
            <span>同一天，OpenAI的财报泄露</span>
          </MaskReveal>
        </h2>
        <hr className="rule" />
      </div>
    </div>
  );
}
