import "./LockinConvenience.css";

export default function LockinConvenience({ step }: { step: number }) {
  return (
    <div className="lc-stage">
      {step === 0 && <LockinDataScene />}
      {step === 1 && <WinnerScene />}
      {step === 2 && <InterfacesScene />}
      {step === 3 && <PredictionScene />}
      {step === 4 && <PewDataScene />}
      {step === 5 && <CbtCycleScene />}
      {step === 6 && <HabitQuoteScene />}
    </div>
  );
}

/* ── Step 0: 系统锁定 — 70/30 大数字+侧栏 ── */
function LockinDataScene() {
  return (
    <div className="lc-lockin">
      <div className="lc-lockin-main">
        <div className="lc-lockin-num">88<span className="lc-lockin-unit">%</span></div>
        <div className="lc-lockin-label-bold">企业常规使用AI</div>
        <div className="lc-lockin-label">至少一个业务职能</div>
      </div>
      <div className="lc-lockin-side">
        <div className="lc-lockin-side-num">60<span className="lc-lockin-side-unit">%</span></div>
        <div className="lc-lockin-side-label">美国人阅读AI搜索摘要</div>
      </div>
      <div className="lc-lockin-note">
        AI正在从"可选工具"变成基础设施。
      </div>
    </div>
  );
}

/* ── Step 1: 温纳 — 上下分割 ── */
function WinnerScene() {
  return (
    <div className="lc-winner">
      <div className="lc-winner-top">
        <div className="lc-winner-name">
          <span className="lc-winner-name-cn">温纳</span>
          <span className="lc-winner-name-en">Winner</span>
        </div>
        <div className="lc-winner-sub">美国技术哲学家</div>
        <h3 className="lc-winner-concept">技术有政治性</h3>
      </div>
      <div className="lc-winner-divider" />
      <div className="lc-winner-bottom">
        <p className="lc-winner-desc">
          不是说"政府用技术做政治"。而是说——某些技术，天然要求特定的社会安排。
        </p>
        <div className="lc-winner-analogy">
          <span className="lc-winner-old">"选择"不用电</span>
          <span className="lc-winner-arrow">→</span>
          <span className="lc-winner-cost">退出正常社会生活</span>
        </div>
      </div>
    </div>
  );
}

/* ── Step 2: AI在每个界面 — CSS图标替代emoji ── */
function InterfacesScene() {
  const interfaces = [
    { icon: "bank", label: "银行客服" },
    { icon: "doc", label: "招聘初筛" },
    { icon: "signal", label: "内容推荐" },
  ];

  return (
    <div className="lc-iface">
      <div className="lc-iface-title">你只需要正常生活</div>
      <div className="lc-iface-grid">
        {interfaces.map((item, i) => (
          <div
            key={item.label}
            className={`lc-iface-card ${i === 0 ? "lc-iface-card-accent" : ""}`}
            style={{ animationDelay: `${i * 150}ms` }}
          >
            <div className={`lc-iface-icon lc-iface-icon-${item.icon}`} />
            <div className="lc-iface-label">{item.label}</div>
            <div className="lc-iface-badge">AI</div>
          </div>
        ))}
      </div>
      <div className="lc-iface-note">
        AI已经在<span className="lc-accent">每一个界面</span>等你了。
      </div>
    </div>
  );
}

/* ── Step 3: 信通院预测 90% ── */
function PredictionScene() {
  return (
    <div className="lc-predict">
      <div className="lc-predict-source">中国信通院 · "十五五"预测</div>
      <div className="lc-predict-hero">
        <span className="lc-predict-num">&gt;90</span>
        <span className="lc-predict-unit">%</span>
      </div>
      <div className="lc-predict-label">新一代智能终端和智能体普及率</div>
      <div className="lc-predict-rule" />
      <p className="lc-predict-punch">
        "不用AI"，正在变成一种<br />
        需要主动付出代价的<span className="lc-accent">奢侈选择</span>。
      </p>
    </div>
  );
}

/* ── Step 4: Pew 30% vs 5% ── */
function PewDataScene() {
  return (
    <div className="lc-pew">
      <div className="lc-pew-source">Pew Research</div>
      <div className="lc-pew-compare">
        <div className="lc-pew-item lc-pew-item-high">
          <div className="lc-pew-num">30<span className="lc-pew-unit">%</span></div>
          <div className="lc-pew-label">认为AI有助于</div>
          <div className="lc-pew-label-bold">提高生产力</div>
        </div>
        <div className="lc-pew-vs">vs</div>
        <div className="lc-pew-item lc-pew-item-low">
          <div className="lc-pew-num">5<span className="lc-pew-unit">%</span></div>
          <div className="lc-pew-label">认为AI</div>
          <div className="lc-pew-label-bold">有害</div>
        </div>
      </div>
      <div className="lc-pew-note">
        即时正向强化，是最强的行为塑造力。
      </div>
    </div>
  );
}

/* ── Step 5: CBT 循环 — 环形可视化 ── */
function CbtCycleScene() {
  const steps = [
    { text: "遇到难度", angle: 0 },
    { text: "走捷径用AI", angle: 60 },
    { text: "即时缓解", angle: 120 },
    { text: "下次更容易", angle: 180 },
    { text: "捷径变默认", angle: 240 },
    { text: "自己做变异常", angle: 300 },
  ];

  return (
    <div className="lc-cycle">
      <div className="lc-cycle-header">
        <span className="lc-cycle-title">认知回避的负向强化循环</span>
        <span className="lc-cycle-source">认知行为学 CBT</span>
      </div>
      <div className="lc-cycle-ring">
        <svg className="lc-cycle-svg" viewBox="0 0 500 500">
          <circle cx="250" cy="250" r="200" fill="none" stroke="var(--rule)" strokeWidth="1" strokeDasharray="4 4" />
          <path d="M 250 50 A 200 200 0 0 1 423 150" fill="none" stroke="var(--accent)" strokeWidth="2" className="lc-cycle-arc" />
          <path d="M 423 350 A 200 200 0 0 1 250 450" fill="none" stroke="var(--accent)" strokeWidth="2" className="lc-cycle-arc lc-cycle-arc-2" />
          <path d="M 77 350 A 200 200 0 0 1 77 150" fill="none" stroke="var(--rule)" strokeWidth="1" />
        </svg>
        {steps.map((s, i) => {
          const rad = (s.angle - 90) * Math.PI / 180;
          const x = 250 + 200 * Math.cos(rad);
          const y = 250 + 200 * Math.sin(rad);
          return (
            <div
              key={s.text}
              className={`lc-cycle-node ${i === steps.length - 1 ? "lc-cycle-node-final" : ""}`}
              style={{
                left: `${x}px`,
                top: `${y}px`,
                animationDelay: `${i * 150}ms`,
              }}
            >
              <span className="lc-cycle-idx">{String(i + 1).padStart(2, "0")}</span>
              <span className="lc-cycle-text">{s.text}</span>
            </div>
          );
        })}
        <div className="lc-cycle-center">循环</div>
      </div>
    </div>
  );
}

/* ── Step 6: 金句 — 左对齐 ── */
function HabitQuoteScene() {
  return (
    <div className="lc-habit">
      <blockquote className="lc-habit-text">
        你甚至不会意识到<br />
        你在做选择。<br />
        因为<span className="lc-accent">选择</span>已经被<br />
        <span className="lc-accent">习惯</span>替代了。
      </blockquote>
      <div className="lc-habit-attr">推力 3-4 · 系统锁定 + 认知便利</div>
    </div>
  );
}
