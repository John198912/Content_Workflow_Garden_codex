import "./Coldopen.css";

const docs = [
  ["ANTHROPIC", "Claude Code 研究", "40 万次真实记录"],
  ["ADOBE", "创作者报告", "1.6 万名创作者"],
  ["OPENAI", "财务信息", "每赚 1 美元的成本"],
];

export default function Coldopen({ step }: { step: number }) {
  return (
    <section className="avc-scene">
      <div className="avc-kicker">2026.06.16 / NEWS DESK</div>
      {step === 0 && (
        <div className="avc-front">
          <div className="avc-headline">AI 正在重新标价</div>
          <div className="avc-subline">不是饭碗问题，是价目表问题</div>
          <div className="avc-price-tag">REPRICE</div>
        </div>
      )}
      {step > 0 && step < 4 && (
        <div className="avc-desk">
          {docs.map(([label, title, note], index) => (
            <article
              className={`avc-doc ${step >= index + 1 ? "is-active" : ""}`}
              key={label}
            >
              <span>{label}</span>
              <h2>{title}</h2>
              <p>{note}</p>
            </article>
          ))}
        </div>
      )}
      {step === 4 && (
        <div className="avc-board">
          <div className="avc-old">
            <span>旧标价</span>
            <b>技能</b>
            <i />
          </div>
          <div className="avc-arrow">→</div>
          <div className="avc-new">
            <span>新标价</span>
            <b>判断力</b>
          </div>
        </div>
      )}
    </section>
  );
}

