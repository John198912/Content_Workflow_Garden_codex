import "./Coldopen.css";

const timeline = [
  ["5.22", "OpenAI 提交 S-1", "IPO 招股书草稿"],
  ["5.26", "Altman 当众认错", "悉尼 AI 会议"],
  ["5.28", "Anthropic 融资", "估值 9650 亿美元"],
];

export default function Coldopen({ step }: { step: number }) {
  const visibleTimeline = step >= 3;

  return (
    <div className="co2-scene">
      {step < 3 && (
        <section className="co2-cover">
          <div className="co2-leaders" aria-label="AI 领导者剪影">
            {["公开叙事", "资本窗口", "就业预言"].map((label) => (
              <article key={label}>
                <i />
                <span>{label}</span>
              </article>
            ))}
          </div>
          <div className="co2-title">
            <span>当 AI 领导者集体</span>
            <b>“改口”</b>
          </div>
          {step === 1 && <p>问题不是说错了，而是为什么现在换说法。</p>}
          {step === 2 && <p>先看三张日历牌。</p>}
        </section>
      )}

      {visibleTimeline && (
        <section className="co2-timeline">
          <div className="co2-file">
            <span>资本时间线</span>
            <b>{step === 6 ? "第 4 天" : "S-1"}</b>
            <p>{step === 7 ? "故事必须变得更好卖" : "公开市场窗口打开"}</p>
          </div>
          <div className="co2-dates">
            {timeline.map(([date, title, note], index) => (
              <article key={date} className={step >= index + 3 ? "is-on" : ""}>
                <b>{date}</b>
                <h2>{title}</h2>
                <p>{note}</p>
              </article>
            ))}
            {step >= 6 && <div className="co2-redline" />}
          </div>
          {step === 7 && (
            <footer>
              公司要卖给公开市场，故事就必须变。
            </footer>
          )}
        </section>
      )}
    </div>
  );
}
