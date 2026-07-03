import "./Repricing.css";

const drops = [
  ["2023", "-5%"],
  ["2024", "-13%"],
  ["2025", "-46%"],
  ["2026", "-80%?"],
];

export default function Repricing({ step }: { step: number }) {
  return (
    <section className="avr-scene">
      {step <= 2 && (
        <div className="avr-expert">
          <article>
            <span>经验丰富的人</span>
            <b>12 次</b>
            <p>指令 / 约 3200 字</p>
          </article>
          <article className="is-muted">
            <span>新手</span>
            <b>5 次</b>
            <p>指令 / 约 600 字</p>
          </article>
          {step === 2 && <footer>杠杆不在工具，杠杆在判断</footer>}
        </div>
      )}

      {step >= 3 && step <= 5 && (
        <div className="avr-price">
          <div className="avr-tag down">
            <span>下沉</span>
            <b>执行</b>
            <p>可流程化 / 可总结 / 可打包</p>
          </div>
          <div className="avr-tag up">
            <span>上浮</span>
            <b>判断力</b>
            <p>方向 / 标准 / 取舍</p>
          </div>
          <h1>{step === 5 ? "重新定价" : "价格正在改写"}</h1>
        </div>
      )}

      {step >= 6 && step <= 8 && (
        <div className="avr-line">
          <h1>非虚构书销量</h1>
          <div className="avr-drops">
            {drops.map(([year, value], index) => (
              <article key={year} className={step >= index + 6 ? "is-on" : ""}>
                <span>{year}</span>
                <b>{value}</b>
              </article>
            ))}
          </div>
          <svg viewBox="0 0 900 320" aria-hidden="true">
            <polyline points="40,70 300,110 560,180 820,275" />
          </svg>
        </div>
      )}

      {step === 9 && (
        <div className="avr-info">
          <article>
            <span>信息</span>
            <b>坍缩进聊天框</b>
          </article>
          <article>
            <span>转化</span>
            <b>改变判断与结构</b>
          </article>
        </div>
      )}
    </section>
  );
}

