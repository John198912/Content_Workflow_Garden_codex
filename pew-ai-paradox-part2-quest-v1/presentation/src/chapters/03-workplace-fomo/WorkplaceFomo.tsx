import "./WorkplaceFomo.css";

export default function WorkplaceFomo({ step }: { step: number }) {
  return (
    <div className="wf-stage">
      {step === 0 && <ShrmDataScene />}
      {step === 1 && <ChinaJobsScene />}
      {step === 2 && <MarxScene />}
      {step === 3 && <FomoTransition />}
      {step === 4 && <FomoPathsScene />}
      {step === 5 && <HanByungChulScene />}
      {step === 6 && <ChinaFomoScene />}
      {step === 7 && <GhostQuoteScene />}
    </div>
  );
}

/* ── Step 0: SHRM 数据 — 40/60 不等宽 ── */
function ShrmDataScene() {
  return (
    <div className="wf-shrm">
      <div className="wf-shrm-source">SHRM 2026 · 美国人力资源管理协会</div>
      <div className="wf-shrm-grid">
        <div className="wf-shrm-card wf-shrm-card-small">
          <div className="wf-shrm-num">40<span className="wf-shrm-unit">%</span></div>
          <div className="wf-shrm-label">CEO 将AI列为</div>
          <div className="wf-shrm-label-bold">组织第一优先级</div>
        </div>
        <div className="wf-shrm-card wf-shrm-card-hero">
          <div className="wf-shrm-num">86<span className="wf-shrm-unit">%</span></div>
          <div className="wf-shrm-label">C级高管计划</div>
          <div className="wf-shrm-label-bold">增加AI投资</div>
        </div>
      </div>
      <div className="wf-shrm-note">
        "不用AI"，在越来越多的职场语境里，等同于"不够努力"。
      </div>
    </div>
  );
}

/* ── Step 1: 中国岗位数据 — 2.29% → 26.23% ── */
function ChinaJobsScene() {
  return (
    <div className="wf-china">
      <div className="wf-china-source">脉脉 2026 · AI岗位占比</div>
      <div className="wf-china-bars">
        <div className="wf-china-bar-group">
          <div className="wf-china-year">2025</div>
          <div className="wf-china-bar-track">
            <div className="wf-china-bar-fill wf-china-bar-old" />
          </div>
          <div className="wf-china-val">2.29%</div>
        </div>
        <div className="wf-china-bar-group wf-china-bar-group-new">
          <div className="wf-china-year">2026</div>
          <div className="wf-china-bar-track">
            <div className="wf-china-bar-fill wf-china-bar-new" />
          </div>
          <div className="wf-china-val wf-china-val-accent">26.23%</div>
        </div>
      </div>
      <div className="wf-china-context">
        字节跳动大规模落地AI Coding。与此同时，传统岗位HC在冻结、缩减。
      </div>
    </div>
  );
}

/* ── Step 2: 马克思"异化" — 上下分割布局 ── */
function MarxScene() {
  return (
    <div className="wf-marx">
      <div className="wf-marx-top">
        <div className="wf-marx-name">
          <span className="wf-marx-name-cn">马克思</span>
          <span className="wf-marx-name-en">Marx</span>
        </div>
        <div className="wf-marx-sub">哲学家</div>
        <h3 className="wf-marx-concept">异化</h3>
      </div>
      <div className="wf-marx-divider" />
      <div className="wf-marx-bottom">
        <p className="wf-marx-desc">
          你"自由地"选择了用AI——但这个自由，是在"失去生计"和"使用AI"之间做的。
        </p>
        <div className="wf-marx-choice">
          <div className="wf-marx-option">失去生计</div>
          <div className="wf-marx-vs">→</div>
          <div className="wf-marx-option wf-marx-option-accent">使用AI</div>
        </div>
        <p className="wf-marx-punch">
          当选项之一是生存威胁时，"自由选择"不是一个准确的描述。
        </p>
      </div>
    </div>
  );
}

/* ── Step 3: FoMO 转场 ── */
function FomoTransition() {
  return (
    <div className="wf-fomo-trans">
      <div className="wf-fomo-trans-data">7 / 10</div>
      <div className="wf-fomo-trans-label">的员工渴望提升AI技能</div>
      <div className="wf-fomo-trans-rule" />
      <p className="wf-fomo-trans-text">
        不是因为"热爱AI"。<br />
        是因为<span className="wf-accent">"害怕不用AI的人超过我"</span>。
      </p>
      <div className="wf-fomo-trans-source">Freshworks 全球调查</div>
    </div>
  );
}

/* ── Step 4: AI FoMO 三条路径 ── */
function FomoPathsScene() {
  const paths = [
    { id: "01", trigger: "感知到技能在贬值", result: "FoMO", final: false },
    { id: "02", trigger: ""机器人老板"的担忧", result: "FoMO", final: false },
    { id: "03", trigger: "同事用AI完成你手动三小时的工作", result: "FoMO", final: true },
  ];

  return (
    <div className="wf-paths">
      <div className="wf-paths-header">
        <span className="wf-paths-title">AI FoMO</span>
        <span className="wf-paths-sub">AI领域的错失恐惧症 · 三条驱动路径</span>
      </div>
      <div className="wf-paths-source">ScienceDirect 2026</div>
      <div className="wf-paths-list">
        {paths.map((p, i) => (
          <div
            key={p.id}
            className={`wf-paths-row ${p.final ? "wf-paths-row-final" : ""}`}
            style={{ animationDelay: `${i * 200}ms` }}
          >
            <span className="wf-paths-idx">{p.id}</span>
            <span className="wf-paths-trigger">{p.trigger}</span>
            <span className="wf-paths-arrow">→</span>
            <span className={`wf-paths-result ${p.final ? "wf-paths-result-accent" : ""}`}>
              {p.result}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ── Step 5: 韩炳哲 — 上下分割，与马克思步区分 ── */
function HanByungChulScene() {
  return (
    <div className="wf-han">
      <div className="wf-han-top">
        <div className="wf-han-name">
          <span className="wf-han-name-cn">韩炳哲</span>
          <span className="wf-han-name-en">Byung-Chul Han</span>
        </div>
        <div className="wf-han-sub">韩裔德国哲学家</div>
        <h3 className="wf-han-concept">倦怠社会</h3>
      </div>
      <div className="wf-han-divider" />
      <div className="wf-han-bottom">
        <p className="wf-han-desc">
          你不需要外部强制。你自己会逼迫自己"优化"。
        </p>
        <div className="wf-han-insight">
          FoMO不是对外部威胁的反应——<br />
          是<span className="wf-accent">绩效主体在AI时代的自我鞭策</span>。
        </div>
      </div>
    </div>
  );
}

/* ── Step 6: 中国FoMO — 95.8% ── */
function ChinaFomoScene() {
  return (
    <div className="wf-cn-fomo">
      <div className="wf-cn-fomo-hero">
        <div className="wf-cn-fomo-num">95.8<span className="wf-cn-fomo-unit">%</span></div>
        <div className="wf-cn-fomo-label">的年轻人在工作和学习中使用AI</div>
        <div className="wf-cn-fomo-source">Soul研究院</div>
      </div>
      <div className="wf-cn-fomo-context">
        <p className="wf-cn-fomo-text">
          别人都在用，你不用？你的孩子不用？
        </p>
        <p className="wf-cn-fomo-punch">
          从职场到教育，<span className="wf-accent">AI军备竞赛</span>无处不在。
        </p>
      </div>
    </div>
  );
}

/* ── Step 7: 金句 — 左对齐 + 幽灵水印 ── */
function GhostQuoteScene() {
  return (
    <div className="wf-ghost">
      <div className="wf-ghost-watermark" />
      <blockquote className="wf-ghost-text">
        你在和谁竞争？<br />
        不是和AI。<br />
        是和一个<span className="wf-accent">想象中的幽灵</span>——<br />
        "用了AI的另一个你"。
      </blockquote>
      <div className="wf-ghost-attr">推力 1-2 · 职场强制 + 竞争FoMO</div>
    </div>
  );
}
