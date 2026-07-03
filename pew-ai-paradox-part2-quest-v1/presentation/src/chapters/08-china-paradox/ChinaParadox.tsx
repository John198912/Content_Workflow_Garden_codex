import "./ChinaParadox.css";

export default function ChinaParadox({ step }: { step: number }) {
  return (
    <div className="cp-stage">
      {step === 0 && <TransitionScene />}
      {step === 1 && <CoreDifferenceScene />}
      {step === 2 && <CulturalScene />}
      {step === 3 && <CeoSchizoScene />}
      {step === 4 && <CostParadoxScene />}
      {step === 5 && <KpiScene />}
      {step === 6 && <CommonQuoteScene />}
      {step === 7 && <BlankScene />}
    </div>
  );
}

/* ── Step 0: 转场 ── */
function TransitionScene() {
  return (
    <div className="cp-transition">
      <h2 className="cp-transition-text">
        聊完全球通用的<br />
        结构性力量，<br />
        我们专门看看<span className="cp-accent">中国</span>。
      </h2>
    </div>
  );
}

/* ── Step 1: 核心差异 ── */
function CoreDifferenceScene() {
  return (
    <div className="cp-diff">
      <div className="cp-diff-columns">
        <div className="cp-diff-col cp-diff-col-west">
          <div className="cp-diff-label">西方</div>
          <div className="cp-diff-question">"我还是不是人？"</div>
          <div className="cp-diff-level">哲学层面</div>
          <div className="cp-diff-desc">人性 · 主体性 · 存在意义</div>
        </div>
        <div className="cp-diff-vs">vs</div>
        <div className="cp-diff-col cp-diff-col-china">
          <div className="cp-diff-label">中国</div>
          <div className="cp-diff-question cp-diff-question-accent">"我还能不能赢？"</div>
          <div className="cp-diff-level">实用层面</div>
          <div className="cp-diff-desc">赚钱 · 失业 · 被时代抛下</div>
        </div>
      </div>
    </div>
  );
}

/* ── Step 2: 文化底色 ── */
function CulturalScene() {
  return (
    <div className="cp-culture">
      <div className="cp-culture-quotes">
        <span className="cp-culture-quote">"技多不压身"</span>
        <span className="cp-culture-quote">"活到老学到老"</span>
      </div>
      <div className="cp-culture-default">
        中国人对新技术的默认态度：<br />
        "多学一样总没错"
      </div>
      <div className="cp-culture-rule" />
      <p className="cp-culture-punch">
        AI在中国被接受的阻力更小。<br />
        但焦虑的深度，<span className="cp-accent">并不比西方浅</span>。
      </p>
    </div>
  );
}

/* ── Step 3: CEO精分 ── */
function CeoSchizoScene() {
  return (
    <div className="cp-ceo">
      <div className="cp-ceo-header">
        <span className="cp-ceo-title">CEO精分</span>
      </div>
      <div className="cp-ceo-voices">
        <div className="cp-ceo-voice cp-ceo-voice-altman">
          <span className="cp-ceo-name">Sam Altman</span>
          <span className="cp-ceo-text">"AI将让所有人实现梦想"</span>
        </div>
        <div className="cp-ceo-vs">vs</div>
        <div className="cp-ceo-voice cp-ceo-voice-amodei">
          <span className="cp-ceo-name">Dario Amodei</span>
          <span className="cp-ceo-text">"如果什么都不做，会很糟"</span>
        </div>
      </div>
      <div className="cp-ceo-china">
        <span className="cp-ceo-china-text">
          中国也一样：台上"AI赋能"，台下<span className="cp-accent">"优化人力"</span>。两种叙事同时运行。
        </span>
      </div>
    </div>
  );
}

/* ── Step 4: 成本悖论 ── */
function CostParadoxScene() {
  return (
    <div className="cp-cost">
      <div className="cp-cost-header">成本悖论</div>
      <div className="cp-cost-flow">
        <div className="cp-cost-step">
          <span className="cp-cost-step-num">01</span>
          <span className="cp-cost-step-text">公司裁了你来省钱</span>
        </div>
        <span className="cp-cost-arrow">→</span>
        <div className="cp-cost-step">
          <span className="cp-cost-step-num">02</span>
          <span className="cp-cost-step-text">省下的钱付给AI公司</span>
        </div>
        <span className="cp-cost-arrow">→</span>
        <div className="cp-cost-step cp-cost-step-accent">
          <span className="cp-cost-step-num">03</span>
          <span className="cp-cost-step-text">你用同一个AI找工作</span>
        </div>
      </div>
    </div>
  );
}

/* ── Step 5: KPI荒诞 ── */
function KpiScene() {
  return (
    <div className="cp-kpi">
      <div className="cp-kpi-header">KPI荒诞</div>
      <div className="cp-kpi-metrics">
        <div className="cp-kpi-metric">
          <span className="cp-kpi-label">用AI写了多少字</span>
          <span className="cp-kpi-val">✓</span>
        </div>
        <div className="cp-kpi-metric">
          <span className="cp-kpi-label">做了多少图</span>
          <span className="cp-kpi-val">✓</span>
        </div>
        <div className="cp-kpi-metric cp-kpi-metric-fade">
          <span className="cp-kpi-label">有没有人读</span>
          <span className="cp-kpi-val">?</span>
        </div>
      </div>
      <p className="cp-kpi-punch">
        AI使用率变成考核指标。<br />
        <span className="cp-accent">认知上在场，精神上缺席。</span>
      </p>
    </div>
  );
}

/* ── Step 6: 共通点金句 ── */
function CommonQuoteScene() {
  return (
    <div className="cp-common">
      <div className="cp-common-rule" />
      <blockquote className="cp-common-text">
        不管是东方还是西方，<br />
        有一点是共通的：<br />
        我们都被<span className="cp-accent">时代的洪流</span><br />
        裹着往前走。
      </blockquote>
      <div className="cp-common-rule" />
    </div>
  );
}

/* ── Step 7: 留白 ── */
function BlankScene() {
  return <div className="cp-blank" />;
}
