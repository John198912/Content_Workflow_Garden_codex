import "./Delegation.css";

export default function Delegation({ step }: { step: number }) {
  return (
    <section className="avd-scene">
      {step <= 2 && (
        <div className="avd-split">
          <h1>{step === 0 ? "判断力是什么？" : "人机分工线"}</h1>
          {step >= 1 && (
            <div className="avd-donuts">
              <article>
                <b>70%</b>
                <span>规划决策</span>
                <i className="plan" />
              </article>
              <article>
                <b>20%</b>
                <span>执行决策</span>
                <i className="exec" />
              </article>
            </div>
          )}
          {step === 2 && <footer>方向在人手里，执行正在交出去</footer>}
        </div>
      )}

      {step >= 3 && step <= 5 && (
        <div className="avd-building">
          <div className="avd-button">委派</div>
          <article className={step >= 4 ? "is-on" : ""}>
            <span>第一层</span>
            <b>知道什么值得做</b>
          </article>
          <article className={step >= 5 ? "is-on" : ""}>
            <span>第二层</span>
            <b>敢把能交的交出去</b>
          </article>
        </div>
      )}

      {step >= 6 && (
        <div className="avd-ruler">
          <article className="old">
            <span>旧尺子</span>
            <b>我亲手做了多少</b>
          </article>
          <article className="new">
            <span>新尺子</span>
            <b>判断撬动多少产出</b>
          </article>
        </div>
      )}
    </section>
  );
}

