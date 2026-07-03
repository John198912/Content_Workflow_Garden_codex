import "./StageThree.css";

export default function StageThree({ step }: { step: number }) {
  return (
    <div className="s3-stage">
      {step === 0 && <IntroScene />}
      {step === 1 && <FillBlankScene />}
      {step === 2 && <ExamplesScene />}
      {step === 3 && <TokenScene />}
      {step === 4 && <FinitudeScene />}
      {step === 5 && <PracticeScene />}
      {step === 6 && <MoatScene />}
    </div>
  );
}

function IntroScene() {
  return (
    <div className="s3-intro">
      <span className="s3-tag">第三阶 · 全篇锚点</span>
      <h2 className="s3-intro-title">从"被动恐惧"到"主动定义意义"</h2>
      <div className="s3-intro-progress">
        <span className="s3-progress-bar" />
        <span className="s3-progress-bar" />
        <span className="s3-progress-bar s3-progress-active" />
      </div>
      <div className="s3-intro-fears">
        <span className="s3-fear">身份恐惧</span>
        <span className="s3-fear s3-fear-anchor">存在论恐惧</span>
      </div>
    </div>
  );
}

function FillBlankScene() {
  return (
    <div className="s3-fill">
      <span className="s3-tag">练习 1</span>
      <h2 className="s3-fill-hero">
        "就算AI比我做得更好，<br />我仍然<em className="s3-fill-blank">______</em>。"
      </h2>
      <p className="s3-fill-sub">不是"我能做什么"。是"我是谁"。</p>
    </div>
  );
}

function ExamplesScene() {
  const examples = [
    "就算AI比我写得更好，我仍然为我爱的人写。",
    "就算AI比我决策更理性，我仍然选择承担我选择的后果。",
    "就算AI能模仿一切对话，我仍然需要有人真正在那里。",
  ];
  return (
    <div className="s3-examples">
      <div className="s3-examples-list">
        {examples.map((e, i) => (
          <div key={i} className="s3-example-card" style={{ animationDelay: `${i * 180}ms` }}>
            <span className="s3-example-num">{String(i + 1).padStart(2, "0")}</span>
            <p className="s3-example-text">{e}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

function TokenScene() {
  return (
    <div className="s3-token">
      <span className="s3-token-watermark">03</span>
      <blockquote className="s3-token-quote">
        重新夺回<br /><em className="s3-accent">"token的源头"</em>
      </blockquote>
    </div>
  );
}

function FinitudeScene() {
  const steps = ["选择", "后果", "承担"];
  return (
    <div className="s3-finitude">
      <span className="s3-tag">练习 2</span>
      <h3 className="s3-finitude-title">有限性练习</h3>
      <div className="s3-finitude-chain">
        {steps.map((s, i) => (
          <div key={s} className="s3-chain-node" style={{ animationDelay: `${i * 200}ms` }}>
            <span className="s3-chain-text">{s}</span>
            {i < steps.length - 1 && <span className="s3-chain-arrow">→</span>}
          </div>
        ))}
      </div>
      <p className="s3-finitude-note">AI不能替你做的不是选择——是承担。</p>
    </div>
  );
}

function MoatScene() {
  return (
    <div className="s3-moat">
      <div className="s3-moat-split">
        <div className="s3-moat-col">
          <span className="s3-moat-label">技能</span>
          <span className="s3-moat-val s3-moat-fade">会贬值</span>
        </div>
        <div className="s3-moat-sep" />
        <div className="s3-moat-col s3-moat-col-accent">
          <span className="s3-moat-label">愿意承担代价</span>
          <span className="s3-moat-val">你的护城河</span>
        </div>
      </div>
      <p className="s3-moat-foot">AI能给出最优解，但它不能替你承担选错的后果。</p>
    </div>
  );
}

function PracticeScene() {
  return (
    <div className="s3-practice">
      <h2 className="s3-practice-hero">
        AI不能替你做的<br />不是选择——是<em className="s3-accent">承担</em>。
      </h2>
      <p className="s3-practice-note">你在重新练习做人。</p>
    </div>
  );
}
