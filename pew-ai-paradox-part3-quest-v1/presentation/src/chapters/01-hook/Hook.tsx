import "./Hook.css";

export default function Hook({ step }: { step: number }) {
  return (
    <div className="hk-stage">
      {step === 0 && <RecapScene />}
      {step === 1 && <DiagnosisScene />}
      {step === 2 && <QuestionScene />}
      {step === 3 && <MapScene />}
    </div>
  );
}

/* ── Step 0: 上期回顾 — 八层恐惧 + 六股推力层叠图 ── */
function RecapScene() {
  const fears = [
    "工作替代", "技能贬值", "失控感", "隐私消亡",
    "信任崩塌", "主体性危机", "存在意义", "死亡隐喻",
  ];
  const forces = [
    "系统设计", "职场强制", "竞争FoMO",
    "系统锁定", "认知便利", "无力感",
  ];

  return (
    <div className="hk-recap">
      <div className="hk-recap-head">
        <span className="hk-recap-series">AI悖论 · 第三期</span>
        <span className="hk-recap-source">Pew Research Center 2026 · n=5,119</span>
      </div>
      <div className="hk-recap-body">
        <div className="hk-recap-col">
          <div className="hk-recap-col-head">
            <span className="hk-recap-num">8</span>
            <span className="hk-recap-label">层恐惧</span>
          </div>
          <div className="hk-recap-list">
            {fears.map((f, i) => (
              <div
                key={f}
                className="hk-recap-item"
                style={{ animationDelay: `${i * 80}ms` }}
              >
                <span className="hk-recap-idx">{String(i + 1).padStart(2, "0")}</span>
                <span className="hk-recap-text">{f}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="hk-recap-divider" />
        <div className="hk-recap-col">
          <div className="hk-recap-col-head">
            <span className="hk-recap-num">6</span>
            <span className="hk-recap-label">股推力</span>
          </div>
          <div className="hk-recap-list">
            {forces.map((f, i) => (
              <div
                key={f}
                className="hk-recap-item"
                style={{ animationDelay: `${(i + 3) * 80}ms` }}
              >
                <span className="hk-recap-idx">{String(i + 1).padStart(2, "0")}</span>
                <span className="hk-recap-text">{f}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
      <div className="hk-recap-foot">
        "使用AI"这件事，根本不是你主动选的。
      </div>
    </div>
  );
}

/* ── Step 1: 核心诊断 — 大字hero + 划线强调 ── */
function DiagnosisScene() {
  return (
    <div className="hk-diagnosis">
      <p className="hk-diag-lead">现在你知道了全貌。</p>
      <div className="hk-diag-hero">
        <span className="hk-diag-strike">你不是精分。</span>
        <div className="hk-diag-rule" />
        <span className="hk-diag-truth">
          你只是<em className="hk-diag-accent">被卡住了</em>。
        </span>
      </div>
      <div className="hk-diag-pulse" />
    </div>
  );
}

/* ── Step 2: 核心问题 — 极简留白 ── */
function QuestionScene() {
  return (
    <div className="hk-question">
      <div className="hk-q-context">但被卡住了——</div>
      <h1 className="hk-q-hero">然后呢？</h1>
      <div className="hk-q-underline" />
    </div>
  );
}

/* ── Step 3: 本文地图 — 三样东西 ── */
function MapScene() {
  const items = [
    { num: "01", title: "一个重命名", desc: "把\u201c症状\u201d重新理解为正常反应" },
    { num: "02", title: "一个方向感", desc: "三阶出路：怎么用，不是不用" },
    { num: "03", title: "一个练习", desc: "你今天就能做的具体动作" },
  ];

  return (
    <div className="hk-map">
      <div className="hk-map-head">
        <span className="hk-map-prefix">本期给你</span>
        <span className="hk-map-count">三样东西</span>
      </div>
      <div className="hk-map-rule" />
      <div className="hk-map-list">
        {items.map((item, i) => (
          <div
            key={item.num}
            className="hk-map-card"
            style={{ animationDelay: `${i * 120}ms` }}
          >
            <span className="hk-map-card-num">{item.num}</span>
            <div className="hk-map-card-body">
              <h3 className="hk-map-card-title">{item.title}</h3>
              <p className="hk-map-card-desc">{item.desc}</p>
            </div>
          </div>
        ))}
      </div>
      <p className="hk-map-note">不给标准答案。因为这个处境没有标准答案。</p>
    </div>
  );
}
