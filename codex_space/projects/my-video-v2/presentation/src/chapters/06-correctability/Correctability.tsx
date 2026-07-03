import "./Correctability.css";

const steps = [
  ["AI 的账单", "正在爆", "INVOICE"],
  ["微软", "取消大部分内部 Claude Code 许可", "MEMO"],
  ["token 计费", "大规模部署成本不可持续", "COST"],
  ["Uber", "5000 名工程师，四个月烧光全年预算", "RECEIPT"],
  ["500-2000 美元", "单人月费，这个账未必算得平", "MONTHLY"],
  ["85%", "企业 AI 成本超预算 10% 以上", "SURVEY"],
  ["84%", "AI 支出让毛利率掉 6 个百分点以上", "MARGIN"],
  ["刷 token 指标", "排行榜追踪 token 消耗", "KPI"],
  ["指标被优化", "真实产出未必变好", "OUTPUT"],
  ["50 万 / 25 万", "高薪工程师与 token 消耗", "QUOTE"],
  ["增强叙事", "比替代叙事更容易算账", "WHY"],
];

export default function Correctability({ step }: { step: number }) {
  const [title, body, label] = steps[Math.min(step, steps.length - 1)]!;

  return (
    <div className="cr2-scene">
      <section className="cr2-layout">
        <div className="cr2-invoice">
          <span>{label}</span>
          {[72, 88, 64, 96].map((width, index) => (
            <i key={index} style={{ "--w": `${width}%` } as React.CSSProperties} />
          ))}
          <b>{step >= 7 ? "KPI" : "OVER BUDGET"}</b>
        </div>
        <main>
          <h2>{title}</h2>
          <p>{body}</p>
          <div className="cr2-stack">
            <span>算力成本</span>
            <span>治理成本</span>
            <span>错误成本</span>
          </div>
        </main>
      </section>
    </div>
  );
}
