import "./Closing.css";

const questions = [
  "我的价值，是不是还停在可被流程化的环节上？",
  "我能定义问题，还是只会完成任务？",
  "我能整合工具，还是只把 AI 当个聊天框？",
  "我能承担判断和后果，还是只会等指令？",
];

export default function Closing({ step }: { step: number }) {
  return (
    <div className="cl-scene">
      {step === 0 && (
        <section className="cl-reprice">
          <span>FINAL ANALYSIS</span>
          <h2>不是岗位消失</h2>
          <h3>是人力<br />重新定价</h3>
        </section>
      )}

      {step === 1 && (
        <section className="cl-ladder">
          {[
            ["压价", "流程执行型工作"],
            ["工具化", "标准化知识工作"],
            ["接管", "中间层协调工作"],
            ["稀缺", "定义问题 · 整合系统 · 承担责任"],
          ].map(([tag, text]) => (
            <article key={tag}>
              <b>{tag}</b>
              <p>{text}</p>
            </article>
          ))}
        </section>
      )}

      {step === 2 && (
        <section className="cl-shell">
          <div className="cl-card">
            <span>表层</span>
            <h2>岗位名字还在</h2>
          </div>
          <div className="cl-card is-red">
            <span>内核</span>
            <h2>价值结构<br />已经换了</h2>
          </div>
          <p>这比“失业”更隐蔽，也更要命。</p>
        </section>
      )}

      {step === 3 && (
        <section className="cl-questions">
          {questions.map((question, index) => (
            <article key={question}>
              <span>{String(index + 1).padStart(2, "0")}</span>
              <p>{question}</p>
            </article>
          ))}
        </section>
      )}

      {step === 4 && (
        <section className="cl-final">
          <h2>别押注<br />别人的预言</h2>
          <p>押注一个真实、稳定、能持续重构自己价值位置的你。</p>
          <footer>这一关，我们一起过。</footer>
        </section>
      )}
    </div>
  );
}
