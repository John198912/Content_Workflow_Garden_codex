import "./StageOne.css";

export default function StageOne({ step }: { step: number }) {
  return (
    <div className="s1-stage">
      {step === 0 && <IntroScene />}
      {step === 1 && <AuditScene />}
      {step === 2 && <NoticeScene />}
      {step === 3 && <OutsourceScene />}
      {step === 4 && <ExistScene />}
      {step === 5 && <ProtectScene />}
    </div>
  );
}

function IntroScene() {
  const fears = ["经济恐惧", "认知恐惧", "技术自主性恐惧"];
  return (
    <div className="s1-intro">
      <div className="s1-intro-head">
        <span className="s1-intro-tag">第一阶</span>
        <h2 className="s1-intro-title">从"被动用"到"有意识地用"</h2>
      </div>
      <div className="s1-intro-progress">
        <span className="s1-progress-bar s1-progress-active" />
        <span className="s1-progress-bar" />
        <span className="s1-progress-bar" />
      </div>
      <div className="s1-intro-fears">
        {fears.map((f, i) => (
          <span key={f} className="s1-intro-fear" style={{ animationDelay: `${i * 120}ms` }}>{f}</span>
        ))}
      </div>
    </div>
  );
}

function AuditScene() {
  const questions = [
    "这次是我主动选择用AI，还是环境替我选了？",
    "如果AI今天不可用，我还能自己完成这件事吗？",
    "这次使用之后，我比使用前更理解这个问题了吗？",
  ];
  return (
    <div className="s1-audit">
      <div className="s1-audit-head">
        <span className="s1-audit-tag">练习 1</span>
        <h3 className="s1-audit-title">AI使用审计</h3>
      </div>
      <div className="s1-audit-qs">
        {questions.map((q, i) => (
          <div key={i} className="s1-audit-q" style={{ animationDelay: `${i * 160}ms` }}>
            <span className="s1-audit-num">{String(i + 1).padStart(2, "0")}</span>
            <p className="s1-audit-text">{q}</p>
          </div>
        ))}
      </div>
      <p className="s1-audit-note">每次用AI前停两秒，问自己这三个问题</p>
    </div>
  );
}

function NoticeScene() {
  return (
    <div className="s1-notice">
      <span className="s1-notice-watermark">01</span>
      <blockquote className="s1-notice-quote">
        <em className="s1-notice-accent">注意</em>本身就是力量的开始。
      </blockquote>
    </div>
  );
}

function OutsourceScene() {
  const examples = ["一次重要的写作", "一个棘手的决策", "和孩子的一次深度对话"];
  return (
    <div className="s1-outsource">
      <div className="s1-outsource-head">
        <span className="s1-outsource-tag">练习 2</span>
        <h3 className="s1-outsource-title">定义你的"不可外包区"</h3>
      </div>
      <div className="s1-outsource-rings">
        <div className="s1-ring s1-ring-outer">
          <span className="s1-ring-label">可外包区</span>
        </div>
        <div className="s1-ring s1-ring-mid">
          <span className="s1-ring-label">灰色地带</span>
        </div>
        <div className="s1-ring s1-ring-core">
          <span className="s1-ring-title">不可外包区</span>
          <span className="s1-ring-count">2~3件事</span>
        </div>
      </div>
      <div className="s1-outsource-items">
        {examples.map((e, i) => (
          <div key={e} className="s1-outsource-item" style={{ animationDelay: `${(i + 3) * 150}ms` }}>
            {e}
          </div>
        ))}
      </div>
    </div>
  );
}

function ExistScene() {
  return (
    <div className="s1-exist">
      <h2 className="s1-exist-hero">
        我有一些东西，<br />
        <em className="s1-exist-accent">不参与效率竞赛</em>。
      </h2>
    </div>
  );
}

function ProtectScene() {
  return (
    <div className="s1-protect">
      <div className="s1-protect-kpi">
        <span className="s1-protect-label">你的KPI</span>
        <span className="s1-protect-val">AI使用率 ↑</span>
      </div>
      <div className="s1-protect-rule" />
      <div className="s1-protect-core">
        <span className="s1-protect-label">你心里那块地方</span>
        <span className="s1-protect-val">知道自己真正在意什么</span>
      </div>
      <p className="s1-protect-cta">那个地方，就是你的不可外包区。<strong>保护它。</strong></p>
    </div>
  );
}
