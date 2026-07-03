import "./Psychology.css";

export default function Psychology({ step }: { step: number }) {
  return (
    <div className="psy-stage">
      {step === 0 && <DissonanceScene />}
      {step === 1 && <SplittingScene />}
      {step === 2 && <ResumeQuote />}
      {step === 3 && <MoralLicenseScene />}
      {step === 4 && <CriticismQuote />}
      {step === 5 && <BullshitJobsScene />}
      {step === 6 && <ArendtTriadScene />}
      {step === 7 && <BurdenQuote />}
    </div>
  );
}

/* ── Step 0: 费斯廷格 认知失调 ── */
function DissonanceScene() {
  return (
    <div className="psy-dissonance">
      <div className="psy-dissonance-left">
        <div className="psy-dissonance-name">
          <span className="psy-dissonance-cn">费斯廷格</span>
          <span className="psy-dissonance-en">Festinger</span>
        </div>
        <div className="psy-dissonance-sub">心理学家 · 1957</div>
        <div className="psy-dissonance-divider" />
        <h3 className="psy-dissonance-concept">认知失调</h3>
      </div>
      <div className="psy-dissonance-right">
        <div className="psy-dissonance-formula">
          <span className="psy-dissonance-belief">"AI是危险的"</span>
          <span className="psy-dissonance-plus">+</span>
          <span className="psy-dissonance-belief">"我每天都在用AI"</span>
          <span className="psy-dissonance-equals">=</span>
          <span className="psy-dissonance-result">心理不适</span>
        </div>
        <div className="psy-dissonance-solve">
          <span className="psy-dissonance-solve-label">最省力的解法</span>
          <span className="psy-dissonance-solve-text">改变信念，不是行为</span>
        </div>
      </div>
    </div>
  );
}

/* ── Step 1: 克莱因 分裂 — 心理隔间 ── */
function SplittingScene() {
  return (
    <div className="psy-splitting">
      <div className="psy-splitting-name">
        <span className="psy-splitting-cn">克莱因</span>
        <span className="psy-splitting-en">Klein</span>
      </div>
      <div className="psy-splitting-sub">精神分析学家 · 分裂机制</div>
      <div className="psy-splitting-compartments">
        <div className="psy-compartment psy-compartment-good">
          <div className="psy-compartment-label">帮我工作的隔间</div>
          <div className="psy-compartment-item">ChatGPT</div>
          <div className="psy-compartment-status">好的</div>
        </div>
        <div className="psy-compartment-crack" />
        <div className="psy-compartment psy-compartment-bad">
          <div className="psy-compartment-label">伤害社会的隔间</div>
          <div className="psy-compartment-item">AI换脸 · 自动化裁员</div>
          <div className="psy-compartment-status">坏的</div>
        </div>
      </div>
    </div>
  );
}

/* ── Step 2: 金句 — 转发+简历 ── */
function ResumeQuote() {
  return (
    <div className="psy-quote-resume">
      <blockquote className="psy-quote-resume-text">
        你可以在转发<br />
        "AI正在摧毁就业"的同时，<br />
        用AI<span className="psy-accent">写完你的简历</span>。
      </blockquote>
    </div>
  );
}

/* ── Step 3: 道德许可 + 福柯赎罪券 ── */
function MoralLicenseScene() {
  return (
    <div className="psy-moral">
      <div className="psy-moral-header">
        <span className="psy-moral-title">道德许可</span>
        <span className="psy-moral-source">心理学 · 反复被验证的现象</span>
      </div>
      <div className="psy-moral-flow">
        <div className="psy-moral-step">
          <span className="psy-moral-step-label">好行为</span>
          <span className="psy-moral-step-text">转发AI风险警告</span>
        </div>
        <span className="psy-moral-arrow">→</span>
        <div className="psy-moral-step">
          <span className="psy-moral-step-label">道德账户</span>
          <span className="psy-moral-step-text">余额+1</span>
        </div>
        <span className="psy-moral-arrow">→</span>
        <div className="psy-moral-step psy-moral-step-accent">
          <span className="psy-moral-step-label">许可</span>
          <span className="psy-moral-step-text">心安理得用ChatGPT</span>
        </div>
      </div>
      <div className="psy-moral-foucault">
        <span className="psy-moral-foucault-name">福柯</span>
        <span className="psy-moral-foucault-text">
          批判本身，正在成为一种<span className="psy-accent">赎罪券</span>。
          批判是许可证，不是刹车。
        </span>
      </div>
    </div>
  );
}

/* ── Step 4: 金句 — 批评AI那天 ── */
function CriticismQuote() {
  return (
    <div className="psy-quote-crit">
      <blockquote className="psy-quote-crit-text">
        你在社交媒体上<br />
        最激烈<span className="psy-accent psy-strike">批评</span>AI的那天，<br />
        可能是你私下<br />
        最<span className="psy-accent">依赖</span>AI的那天。
      </blockquote>
    </div>
  );
}

/* ── Step 5: 格雷伯 Bullshit Jobs ── */
function BullshitJobsScene() {
  return (
    <div className="psy-bullshit">
      <div className="psy-bullshit-left">
        <div className="psy-bullshit-name">
          <span className="psy-bullshit-cn">格雷伯</span>
          <span className="psy-bullshit-en">Graeber</span>
        </div>
        <div className="psy-bullshit-sub">人类学家 · 《毫无意义的工作》</div>
        <div className="psy-bullshit-divider" />
        <h3 className="psy-bullshit-concept">意义真空</h3>
      </div>
      <div className="psy-bullshit-right">
        <p className="psy-bullshit-desc">
          现代社会里，大量从业者<br />
          自己都觉得自己的工作没有意义。
        </p>
        <div className="psy-bullshit-compare">
          <span className="psy-bullshit-option">用AI填表</span>
          <span className="psy-bullshit-vs">vs</span>
          <span className="psy-bullshit-option">亲手填表</span>
        </div>
        <p className="psy-bullshit-punch">
          如果你的工作就是这种性质——<br />
          <span className="psy-accent">有什么区别？</span>
        </p>
      </div>
    </div>
  );
}

/* ── Step 6: 阿伦特 三分法 ── */
function ArendtTriadScene() {
  return (
    <div className="psy-triad">
      <div className="psy-triad-header">
        <span className="psy-triad-title">劳动 · 工作 · 行动</span>
        <span className="psy-triad-source">阿伦特 三分法</span>
      </div>
      <div className="psy-triad-flow">
        <div className="psy-triad-item psy-triad-item-work">
          <span className="psy-triad-label">工作</span>
          <span className="psy-triad-desc">有意义的创造</span>
        </div>
        <span className="psy-triad-arrow">→</span>
        <span className="psy-triad-degrade">系统性降格</span>
        <span className="psy-triad-arrow">→</span>
        <div className="psy-triad-item psy-triad-item-labor">
          <span className="psy-triad-label">劳动</span>
          <span className="psy-triad-desc">可替代的重复</span>
        </div>
      </div>
      <p className="psy-triad-insight">
        你怕AI替代的，是一份<br />
        <span className="psy-accent">你自己都觉得没有意义的工作</span>。
      </p>
    </div>
  );
}

/* ── Step 7: 金句 — 减轻无价值劳动 ── */
function BurdenQuote() {
  return (
    <div className="psy-burden">
      <div className="psy-burden-rule" />
      <blockquote className="psy-burden-text">
        你不是在用AI<br />
        逃避有价值的劳动。<br />
        你是在用AI减轻<br />
        <span className="psy-accent">无价值劳动</span>的负担。
      </blockquote>
      <div className="psy-burden-punch">这个区别很重要。</div>
      <div className="psy-burden-rule" />
    </div>
  );
}
