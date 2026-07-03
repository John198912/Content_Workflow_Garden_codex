import "./TwoKnowledges.css";

const cards = [
  ["核心原话", "我很高兴自己错了"],
  ["承认之一", "初级白领淘汰更轻"],
  ["承认之二", "社会经济影响判断错误"],
  ["旧警告", "即时淘汰风险 / 客服岗位消失"],
  ["人性理由", "AI 代回消息被发现，信任下降"],
  ["资本提醒", "每一句发言都被定价"],
];

export default function TwoKnowledges({ step }: { step: number }) {
  if (step === 0) {
    return (
      <div className="tw2-scene">
        <section className="tw2-intro">
          <span>公开发言记录</span>
          <h2>Altman 到底说了什么？</h2>
          <div className="tw2-transcript"><i /><i /><i /></div>
        </section>
      </div>
    );
  }

  const [label, title] = cards[Math.min(step - 1, cards.length - 1)]!;

  return (
    <div className="tw2-scene">
      <section className="tw2-card">
        <aside>
          <span>TRANSCRIPT</span>
          <b>{String(step).padStart(2, "0")}</b>
        </aside>
        <main>
          <span>{label}</span>
          <h2>{title}</h2>
          {step === 5 && (
            <div className="tw2-inbox">
              <div>Slack / 邮件</div>
              <div>AI 代回</div>
              <div className="is-red">被发现</div>
              <div>信任下降</div>
            </div>
          )}
          {step !== 5 && <div className="tw2-lines"><i /><i /><i /></div>}
        </main>
      </section>
    </div>
  );
}
