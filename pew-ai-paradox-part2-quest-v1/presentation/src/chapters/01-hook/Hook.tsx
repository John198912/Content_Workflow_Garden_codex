import "./Hook.css";

export default function Hook({ step }: { step: number }) {
  return (
    <div className="hk-stage">
      {step === 0 && <RecapScene />}
      {step === 1 && <QuestionScene />}
      {step === 2 && <SurfaceAnswerScene />}
      {step === 3 && <MapScene />}
    </div>
  );
}

/* ── Step 0: 上期回顾 — 恐惧层级图 ── */
function RecapScene() {
  /* 从浅到深：越深越靠近存在性焦虑 */
  const fears = [
    { label: "工作替代", depth: "表层" },
    { label: "技能贬值", depth: "表层" },
    { label: "失控感", depth: "中层" },
    { label: "隐私消亡", depth: "中层" },
    { label: "信任崩塌", depth: "深层" },
    { label: "主体性危机", depth: "深层" },
    { label: "存在意义", depth: "核心" },
    { label: "死亡隐喻", depth: "核心" },
  ];

  return (
    <div className="hk-recap">
      <div className="hk-recap-left">
        <div className="hk-recap-headline">
          <span className="hk-recap-prefix">AI的</span>
          <span className="hk-recap-num">八</span>
          <span className="hk-recap-suffix">层恐惧</span>
        </div>
        <p className="hk-recap-desc">
          从"工作会不会没了"<br />
          一路深挖到<br />
          "它不会死，所以它不懂我为什么活"
        </p>
      </div>
      <div className="hk-recap-right">
        <div className="hk-fear-stack">
          {fears.map((f, i) => (
            <div
              key={f.label}
              className={`hk-fear-layer hk-fear-${f.depth}`}
              style={{ animationDelay: `${i * 90}ms` }}
            >
              <span className="hk-fear-index">{String(i + 1).padStart(2, "0")}</span>
              <span className="hk-fear-label">{f.label}</span>
              <span className="hk-fear-depth">{f.depth}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ── Step 1: 核心问题 — 非对称布局 ── */
function QuestionScene() {
  return (
    <div className="hk-question">
      <div className="hk-q-context">
        但有一个问题，我们没回答。
      </div>
      <div className="hk-q-rule" />
      <div className="hk-q-main">
        <p className="hk-q-lead">如果你真的这么害怕AI</p>
        <h2 className="hk-q-hero">
          为什么你<br />
          <em className="hk-q-accent">每天都在用？</em>
        </h2>
      </div>
      <div className="hk-q-source">
        <span className="hk-q-source-dot" />
        Pew Research Center 2026 · n=5,119
      </div>
    </div>
  );
}

/* ── Step 2: 表面答案划掉 → 真正答案 ── */
function SurfaceAnswerScene() {
  return (
    <div className="hk-surface">
      <div className="hk-surface-old">
        <span className="hk-surface-strike">因为它好用啊。</span>
      </div>
      <div className="hk-surface-break" />
      <div className="hk-surface-new">
        <p className="hk-surface-hero">
          你是<span className="hk-surface-accent">被推进去的</span>。
        </p>
        <p className="hk-surface-sub">
          就像你每天加班，不全是因为"喜欢工作"一样。
          你使用AI的真正原因，和"好不好用"关系不大。
        </p>
      </div>
    </div>
  );
}

/* ── Step 3: 本文地图 — 结构概览 ── */
function MapScene() {
  const forces = [
    { label: "系统设计", note: "不用就出局" },
    { label: "职场强制", note: "绩效压力" },
    { label: "竞争FoMO", note: "害怕被超过" },
    { label: "系统锁定", note: "别无选择" },
    { label: "认知便利", note: "即时正反馈" },
    { label: "无力感", note: "反正挡不住" },
  ];
  const mechanisms = [
    { label: "认知失调", note: "合理化矛盾" },
    { label: "道德许可", note: "批判即赎罪" },
    { label: "意义真空", note: "工作本无意义" },
  ];

  return (
    <div className="hk-map">
      <div className="hk-map-header">
        <h3 className="hk-map-title">本文地图</h3>
        <p className="hk-map-sub">六股推力 × 三种机制 → 你看不见的力量</p>
      </div>
      <div className="hk-map-rule" />
      <div className="hk-map-body">
        <div className="hk-map-col hk-map-col-forces">
          <div className="hk-map-col-head">
            <span className="hk-map-col-num">6</span>
            <span className="hk-map-col-name">结构性推力</span>
          </div>
          <div className="hk-map-list">
            {forces.map((f, i) => (
              <div
                key={f.label}
                className="hk-map-row hk-map-row-force"
                style={{ animationDelay: `${i * 80}ms` }}
              >
                <span className="hk-map-row-idx">{String(i + 1).padStart(2, "0")}</span>
                <span className="hk-map-row-label">{f.label}</span>
                <span className="hk-map-row-note">{f.note}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="hk-map-sep" />
        <div className="hk-map-col hk-map-col-mech">
          <div className="hk-map-col-head">
            <span className="hk-map-col-num">3</span>
            <span className="hk-map-col-name">心理机制</span>
          </div>
          <div className="hk-map-list">
            {mechanisms.map((m, i) => (
              <div
                key={m.label}
                className="hk-map-row hk-map-row-mech"
                style={{ animationDelay: `${(i + 6) * 80}ms` }}
              >
                <span className="hk-map-row-idx">{String(i + 1).padStart(2, "0")}</span>
                <span className="hk-map-row-label">{m.label}</span>
                <span className="hk-map-row-note">{m.note}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
