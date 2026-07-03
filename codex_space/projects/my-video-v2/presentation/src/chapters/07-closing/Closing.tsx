import "./Closing.css";

const steps = [
  ["人力", "重新定价", "不是岗位消失"],
  ["压价", "流程执行型工作"],
  ["工具化", "标准化知识工作"],
  ["接管", "中间层协调工作"],
  ["稀缺", "定义问题 · 整合系统 · 承担责任"],
  ["价值结构", "已经换了"],
  ["问题 1", "我的价值，还停在可被流程化的环节上吗？"],
  ["问题 2 / 3", "我能定义问题？我能整合工具？"],
  ["问题 4", "我能承担判断和后果吗？"],
  ["叙事会变", "组织策略会变，资本故事也会变"],
  ["不会贬值的", "是能持续重构价值位置的你"],
  ["这一关", "我们一起过"],
];

export default function Closing({ step }: { step: number }) {
  const [tag, title, body] = steps[Math.min(step, steps.length - 1)]!;

  return (
    <div className="cl2-scene">
      <section className="cl2-layout">
        <span>{tag}</span>
        <h2>{title}</h2>
        {body && <p>{body}</p>}
        <div className="cl2-matrix">
          {["压价", "工具化", "接管", "稀缺"].map((item, index) => (
            <article key={item} className={step > index ? "is-on" : ""}>
              {item}
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
