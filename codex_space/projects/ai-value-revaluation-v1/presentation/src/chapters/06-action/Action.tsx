import "./Action.css";

const rightItems = ["客户真正关心什么", "方案哪里会出问题", "什么算好，什么算糟"];

export default function Action({ step }: { step: number }) {
  return (
    <section className="ava-scene">
      {step <= 2 && (
        <div className="ava-sheet">
          <h1>重新定价盘点</h1>
          <div className="ava-cols">
            <article>
              <span>AI 能做就贬值</span>
              <p>总结 / 初稿 / 常规整理</p>
            </article>
            <article className="right">
              <span>我做才有价值</span>
              {rightItems.map((item, index) => (
                <p key={item} className={step >= index ? "is-on" : ""}>
                  {item}
                </p>
              ))}
            </article>
          </div>
        </div>
      )}

      {step >= 3 && step <= 4 && (
        <div className="ava-experiment">
          <span>一周实验</span>
          <b>交出去一次</b>
          <p>AI 能做到七八成的任务</p>
          {step === 4 && <footer>省下来的时间，只做判断</footer>}
        </div>
      )}

      {step === 5 && (
        <div className="ava-close">
          <p>AI 是工具</p>
          <p>哲学是地基</p>
          <b>你才是杠杆的支点</b>
        </div>
      )}
    </section>
  );
}

