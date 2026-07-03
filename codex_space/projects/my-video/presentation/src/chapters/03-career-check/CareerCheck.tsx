import "./CareerCheck.css";

export default function CareerCheck({ step }: { step: number }) {
  return (
    <div className="cc-scene">
      {step === 0 && (
        <section className="cc-clipping">
          <div className="cc-paper">
            <span>FORTUNE CLIP</span>
            <h1>walking back AI jobs apocalypse prophecies</h1>
          </div>
          <aside>
            <b>AMODEI FILE</b>
            <p>末日预言<br />开始往回收。</p>
          </aside>
        </section>
      )}

      {step === 1 && (
        <section className="cc-doom">
          <div className="cc-big hero-num">50%</div>
          <div className="cc-table">
            <div><span>目标</span><b>初级白领</b></div>
            <div><span>周期</span><b>5 年内</b></div>
            <div><span>失业率</span><b>10%-20%</b></div>
          </div>
        </section>
      )}

      {step === 2 && (
        <section className="cc-rebuttal">
          <aside>
            <span>NVIDIA REBUTTAL</span>
            <b>现场反驳</b>
          </aside>
          <div className="cc-quote-card">
            <div className="cc-quote-mark">"</div>
            <blockquote>他说的话，<br />我几乎全部不同意。</blockquote>
            <p>Jensen Huang</p>
            <div className="cc-soundbars">{Array.from({ length: 22 }).map((_, i) => <i key={i} />)}</div>
          </div>
        </section>
      )}

      {step === 3 && (
        <section className="cc-ninety">
          <div className="cc-donut"><span>90%</span></div>
          <div className="cc-expansion">
            <p>剩下的 10%</p>
            <h2>膨胀成 100%</h2>
            <b>生产力 ×10</b>
          </div>
        </section>
      )}

      {step === 4 && (
        <section className="cc-jeevons">
          <div className="cc-chain">
            <span>成本下降</span>
            <i />
            <span>需求膨胀</span>
            <i />
            <span>叙事软化</span>
          </div>
          <h2>杰文斯悖论</h2>
          <p>同一套逻辑，从“灭掉一半白领”换成“生产力翻十倍”。</p>
        </section>
      )}
    </div>
  );
}
