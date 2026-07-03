import "./TwoKnowledges.css";

const confessionLines = [
  ["初级白领淘汰", "比我预期轻得多"],
  ["社会经济影响", "我的判断相当错误"],
];

export default function TwoKnowledges({ step }: { step: number }) {
  return (
    <div className="tw-scene">
      {step === 0 && (
        <section className="tw-front">
          <div className="tw-mast">TRANSCRIPT · SAM ALTMAN · SYDNEY</div>
          <div className="tw-front-layout">
            <blockquote>"I'm delighted to be wrong about this."</blockquote>
            <aside className="tw-portrait">
              <div className="tw-silhouette">
                <svg viewBox="0 0 140 160">
                  <circle cx="70" cy="50" r="30" />
                  <path d="M25 146c8-38 29-58 45-58s37 20 45 58z" />
                </svg>
              </div>
              <b>ALT MAN</b>
              <span>PUBLIC REMARKS BEFORE IPO WINDOW</span>
            </aside>
          </div>
          <p className="tw-translation">我很高兴自己错了。</p>
        </section>
      )}

      {step === 1 && (
        <section className="tw-affidavit">
          <div className="tw-stamp">WRONG</div>
          <div className="tw-affidavit-copy">
            <span>ON RECORD</span>
            <h2>他承认了两件事</h2>
            <div className="tw-confession-grid">
              {confessionLines.map(([label, text]) => (
                <article key={label}>
                  <b>{label}</b>
                  <p>{text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      {step === 2 && (
        <section className="tw-before-after">
          <article>
            <span>2025.06</span>
            <h2>即时淘汰风险</h2>
            <p>大量客服岗位将消失</p>
          </article>
          <div className="tw-rip" />
          <article className="is-now">
            <span>NOW</span>
            <h2>我很高兴自己错了</h2>
            <p>社会经济影响判断错误</p>
          </article>
        </section>
      )}

      {step === 3 && (
        <section className="tw-inbox">
          <div className="tw-mail-stack">
            {["Slack reply", "Email draft", "AI assisted", "Recipient noticed"].map((item, index) => (
              <div key={item} className={index === 3 ? "is-warning" : ""}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <b>{item}</b>
              </div>
            ))}
          </div>
          <div className="tw-trust-copy">
            <h2>人性化理由</h2>
            <p>AI 代回消息被发现后，对方反应变差。</p>
            <div className="tw-meter"><i /></div>
          </div>
        </section>
      )}

      {step === 4 && (
        <section className="tw-pricing">
          <table>
            <tbody>
              <tr>
                <th>Anthropic</th>
                <td>9650 亿美元估值</td>
              </tr>
              <tr>
                <th>OpenAI</th>
                <td>IPO 叙事窗口</td>
              </tr>
              <tr>
                <th>CEO 发言</th>
                <td>上市前被市场定价</td>
              </tr>
            </tbody>
          </table>
          <div>
            <h2>每一句公开发言</h2>
            <p>都不是孤立的观点，而是资产价格的一部分。</p>
          </div>
        </section>
      )}
    </div>
  );
}
