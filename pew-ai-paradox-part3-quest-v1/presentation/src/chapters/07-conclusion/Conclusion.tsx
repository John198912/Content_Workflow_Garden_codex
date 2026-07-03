import "./Conclusion.css";

export default function Conclusion({ step }: { step: number }) {
  return (
    <div className="cn-stage">
      {step === 0 && <SummaryScene />}
      {step === 1 && <FinitudeScene />}
      {step === 2 && <UltimateScene />}
      {step === 3 && <EndScene />}
    </div>
  );
}

function SummaryScene() {
  return (
    <div className="cn-summary">
      <div className="cn-summary-rule" />
      <h2 className="cn-summary-hero">
        你不用立刻停止用AI<br />
        <em className="cn-accent">——你只需要开始注意自己在什么时候用它。</em>
      </h2>
      <div className="cn-summary-data">
        <span className="cn-summary-num">63%</span>
        <span className="cn-summary-label">的人觉得AI太快</span>
      </div>
      <p className="cn-summary-note">"太快"不是速度问题——是方向问题。</p>
    </div>
  );
}

function FinitudeScene() {
  const chain = [
    { cause: "你会死", effect: "所以你珍惜" },
    { cause: "你会失去", effect: "所以你选择" },
    { cause: "你会选错", effect: "所以你承担" },
  ];
  return (
    <div className="cn-finitude">
      <h2 className="cn-finitude-hero">你的有限性<em className="cn-accent">不是缺陷</em>。</h2>
      <div className="cn-finitude-chain">
        {chain.map((c, i) => (
          <div key={i} className="cn-finitude-row" style={{ animationDelay: `${i * 180}ms` }}>
            <span className="cn-finitude-cause">{c.cause}</span>
            <span className="cn-finitude-arrow">→</span>
            <span className="cn-finitude-effect">{c.effect}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function UltimateScene() {
  return (
    <div className="cn-ultimate">
      <p className="cn-ultimate-lead">AI时代最大的命题</p>
      <h1 className="cn-ultimate-hero">
        你想成为<br /><em className="cn-accent">什么样的人？</em>
      </h1>
    </div>
  );
}

function EndScene() {
  return (
    <div className="cn-end">
      <div className="cn-end-stack">
        <div className="cn-end-row">
          <span className="cn-end-key">AI</span>
          <span className="cn-end-val">是工具</span>
        </div>
        <div className="cn-end-row">
          <span className="cn-end-key">哲学</span>
          <span className="cn-end-val">是地基</span>
        </div>
        <div className="cn-end-row cn-end-row-accent">
          <span className="cn-end-key">你</span>
          <span className="cn-end-val">才是杠杆的支点</span>
        </div>
      </div>
      <div className="cn-end-rule" />
      <p className="cn-end-final">
        因为只有你，会死。<br />所以只有你，懂得为什么要活。
      </p>
      <span className="cn-end-series">AI悖论 · 三期完</span>
    </div>
  );
}
