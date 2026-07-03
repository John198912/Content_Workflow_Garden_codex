import "./ThreeStamps.css";

const adobe = [
  ["87%", "加速增长"],
  ["57%", "需要编辑"],
  ["81%", "判断关键"],
];

export default function ThreeStamps({ step }: { step: number }) {
  return (
    <section className="avs-scene">
      {step <= 3 && (
        <div className="avs-report">
          <h1>Adobe 创作者报告</h1>
          <div className="avs-numbers">
            {adobe.map(([num, label], index) => (
              <article key={num} className={step >= index ? "is-on" : ""}>
                <b>{num}</b>
                <span>{label}</span>
              </article>
            ))}
          </div>
          {step === 3 && <footer>声音 / 品味 / 判断</footer>}
        </div>
      )}

      {step >= 4 && step <= 6 && (
        <div className="avs-bill">
          <article>
            <span>2024</span>
            <b>$2.37</b>
            <p>每赚 1 美元的成本</p>
          </article>
          <article className="is-current">
            <span>2025</span>
            <b>$1.60</b>
            <p>仍然昂贵，但在改善</p>
          </article>
          {step === 6 && <footer>工具门票会越来越便宜</footer>}
        </div>
      )}

      {step >= 7 && (
        <div className="avs-stamps">
          <article className="is-stamped">工具更便宜</article>
          <article className="is-stamped">执行更便宜</article>
          <article className="is-stamped">判断更昂贵</article>
          {step >= 8 && <p>边界：当前快照 / 样本有限 / 不是永恒规律</p>}
          {step === 9 && <b>这不是恐慌，是位置校准</b>}
        </div>
      )}
    </section>
  );
}

