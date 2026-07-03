import "./StageTwo.css";

export default function StageTwo({ step }: { step: number }) {
  return (
    <div className="s2-stage">
      {step === 0 && <IntroScene />}
      {step === 1 && <AgreementScene />}
      {step === 2 && <CheckScene />}
      {step === 3 && <BoundaryScene />}
      {step === 4 && <SpaceScene />}
    </div>
  );
}

function IntroScene() {
  const fears = ["安全恐惧", "自主性恐惧", "情感异化恐惧"];
  return (
    <div className="s2-intro">
      <span className="s2-tag">第二阶</span>
      <h2 className="s2-intro-title">从"恐惧AI"到"与AI建立边界"</h2>
      <div className="s2-intro-progress">
        <span className="s2-progress-bar" />
        <span className="s2-progress-bar s2-progress-active" />
        <span className="s2-progress-bar" />
      </div>
      <div className="s2-fears">{fears.map(f => <span key={f} className="s2-fear">{f}</span>)}</div>
    </div>
  );
}

function AgreementScene() {
  const clauses = [
    { n: "01", text: "最终判断权在我。AI可以建议，不可以决定。" },
    { n: "02", text: "保留\u201c亲手思考\u201d的时间。每天至少一件事不借助AI。" },
    { n: "03", text: "AI可以是情感急救包，但不能是情感替代品。我需要真实的人。" },
  ];
  return (
    <div className="s2-agreement">
      <div className="s2-agree-head"><span className="s2-tag">练习 1</span><h3 className="s2-agree-title">和自己签一份协议</h3></div>
      <div className="s2-agree-list">
        {clauses.map((c, i) => (
          <div key={c.n} className="s2-agree-row" style={{ animationDelay: `${i * 160}ms` }}>
            <span className="s2-agree-num">{c.n}</span>
            <p className="s2-agree-text">{c.text}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

function CheckScene() {
  const checks = [
    { q: "我学到了什么？", warn: "没学到任何东西 = 红灯" },
    { q: "我的注意力被AI引向了哪里？", warn: "是我定的方向，还是AI推的方向？" },
    { q: "有没有一件事我应该自己来？", warn: "但我交给了AI？" },
  ];
  return (
    <div className="s2-check">
      <div className="s2-check-head"><span className="s2-tag">练习 2</span><h3 className="s2-check-title">三秒检查</h3></div>
      <div className="s2-check-list">
        {checks.map((c, i) => (
          <div key={i} className="s2-check-row" style={{ animationDelay: `${i * 160}ms` }}>
            <p className="s2-check-q">{c.q}</p>
            <p className="s2-check-warn">{c.warn}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

function BoundaryScene() {
  return (
    <div className="s2-boundary">
      <span className="s2-boundary-watermark">02</span>
      <blockquote className="s2-boundary-quote">
        我知道我在用，<br />我知道为什么用，<br /><em className="s2-accent">我知道什么时候该停。</em>
      </blockquote>
      <p className="s2-boundary-sub">这就是边界。</p>
    </div>
  );
}

function SpaceScene() {
  const items = ["你的价值观", "你的犹豫", "你愿意为什么承担代价"];
  return (
    <div className="s2-space">
      <p className="s2-space-lead">保留一块"不学AI"的空间</p>
      <div className="s2-space-items">
        {items.map((it, i) => (
          <div key={it} className="s2-space-item" style={{ animationDelay: `${i * 150}ms` }}>
            {it}
          </div>
        ))}
      </div>
      <p className="s2-space-foot">这才是你真正不可替代的部分。</p>
    </div>
  );
}
