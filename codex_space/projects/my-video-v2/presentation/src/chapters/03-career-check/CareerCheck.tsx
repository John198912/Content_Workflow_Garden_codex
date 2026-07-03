import "./CareerCheck.css";

const steps = [
  ["末日预言", "开始往回收", "AMODEI FILE"],
  ["收回 AI 失业末日预言", "英文标题只做来源，中文才是主表达", "FORTUNE"],
  ["50%", "五年内最多一半初级白领工作消失", "OLD CLAIM"],
  ["10%-20%", "全球失业率预测 + 黄仁勋反驳", "REBUTTAL"],
  ["90%", "一份工作被自动化的部分", "NEW CLAIM"],
  ["10% → 100%", "剩下的工作重新膨胀", "EXPANSION"],
  ["杰文斯悖论", "成本下降，需求反而可能膨胀", "FRAME"],
  ["同一骨架", "换成更适合资本市场的说法", "NARRATIVE"],
];

export default function CareerCheck({ step }: { step: number }) {
  const [title, body, label] = steps[Math.min(step, steps.length - 1)]!;

  return (
    <div className="cc2-scene">
      <section className={`cc2-layout cc2-step-${step}`}>
        <aside>
          <span>{label}</span>
          <i />
        </aside>
        <main>
          <h2>{title}</h2>
          <p>{body}</p>
          <div className="cc2-proof">
            {step >= 4 ? <div className="cc2-donut"><b>{step === 4 ? "90%" : "×10"}</b></div> : <div className="cc2-clip"><i /><i /><i /></div>}
          </div>
        </main>
      </section>
    </div>
  );
}
