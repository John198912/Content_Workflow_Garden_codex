import "./PersonalStory.css";

export default function PersonalStory({ step }: { step: number }) {
  return (
    <div className="ps-scene">
      {step === 0 && (
        <section className="ps-evans">
          <header>
            <span>5.24 · BENEDICT EVANS</span>
            <b>Predicting AI job exposure</b>
          </header>
          <blockquote>"almost entirely bullshit"</blockquote>
          <p>给 AI 就业冲击打分，几乎全是扯淡。</p>
        </section>
      )}

      {step === 1 && (
        <section className="ps-test ps-test-news">
          <aside>TEST 01</aside>
          <div className="ps-test-copy">
            <h2>报纸测试</h2>
            <p>模型能预测互联网摧毁新闻业商业模式吗？</p>
          </div>
          <div className="ps-news-stack">
            <b>CLASSIFIEDS</b>
            <i /><i /><i />
            <span>REVENUE MODEL BROKEN</span>
          </div>
        </section>
      )}

      {step === 2 && (
        <section className="ps-test ps-test-uber">
          <aside>TEST 02</aside>
          <div className="ps-test-copy">
            <h2>Uber 测试</h2>
            <p>1995 年的互联网暴露度，能预测出租车行业被颠覆吗？</p>
          </div>
          <div className="ps-route">
            <em />
            <i /><i /><i />
            <span>APP LAYER</span>
          </div>
        </section>
      )}

      {step === 3 && (
        <section className="ps-test ps-test-cpa">
          <aside>TEST 03</aside>
          <div className="ps-test-copy">
            <h2>CPA 测试</h2>
            <p>财务自动化一个世纪，为什么 CPA 数量反而越来越多？</p>
          </div>
          <div className="ps-ledger">
            <i /><i /><i /><i />
            <b>CPA COUNT</b>
          </div>
        </section>
      )}

      {step === 4 && (
        <section className="ps-yale">
          <div className="ps-flatline"><i /></div>
          <div>
            <span>YALE BUDGET LAB</span>
            <h2>没有统计上的<br />显著变化</h2>
            <p>职业构成和失业时长没有明显跳变。</p>
          </div>
        </section>
      )}

      {step === 5 && (
        <section className="ps-reframe">
          <article>
            <span>错误问题</span>
            <h2>AI 会不会<br />替代工作？</h2>
          </article>
          <article className="is-answer">
            <span>真正问题</span>
            <h2>它如何重构<br />整个系统？</h2>
          </article>
          <footer>流水线 / SOP / 大语言模型：改变的都是系统，不只是岗位。</footer>
        </section>
      )}
    </div>
  );
}
