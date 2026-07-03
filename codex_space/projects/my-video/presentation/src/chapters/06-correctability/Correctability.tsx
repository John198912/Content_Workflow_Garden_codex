import "./Correctability.css";

export default function Correctability({ step }: { step: number }) {
  return (
    <div className="cr-scene">
      {step === 0 && (
        <section className="cr-cover">
          <div className="cr-invoice">
            <span>INVOICE · AI DEPLOYMENT</span>
            <div><b>compute</b><i /></div>
            <div><b>tokens</b><i /></div>
            <div><b>governance</b><i /></div>
            <strong>OVER BUDGET</strong>
          </div>
          <div className="cr-cover-copy">
            <h2>AI 的账单</h2>
            <h3>正在爆</h3>
            <p>这条线，正在悄悄改写所有叙事。</p>
          </div>
        </section>
      )}

      {step === 1 && (
        <section className="cr-file">
          <aside>MICROSOFT · 2026.05</aside>
          <div className="cr-memo">
            <span>INTERNAL LICENSE MEMO</span>
            <h2>取消大部分内部 Claude Code 许可</h2>
            <p>token 计费模式让大规模部署成本不可持续。</p>
            <b>UNSUSTAINABLE</b>
          </div>
        </section>
      )}

      {step === 2 && (
        <section className="cr-uber">
          <div className="cr-receipt">
            <span>UBER · CLAUDE CODE</span>
            <b>4 个月</b>
            <strong>全年 AI 预算烧光</strong>
          </div>
          <div className="cr-table">
            <div><span>工程师</span><b>5000 名</b></div>
            <div><span>预算</span><b>全年烧光</b></div>
            <div><span>月费</span><b>500-2000 美元</b></div>
          </div>
        </section>
      )}

      {step === 3 && (
        <section className="cr-costs">
          <header>
            <span>ENTERPRISE AI COST SURVEY</span>
            <h2>成本正在从效率故事里漏出来</h2>
          </header>
          <article><b>85%</b><p>AI 成本超预算 10% 以上</p><i /></article>
          <article><b>84%</b><p>AI 支出让毛利率掉 6 个百分点以上</p><i /></article>
        </section>
      )}

      {step === 4 && (
        <section className="cr-token">
          <div className="cr-board">
            <header>AI USAGE KPI</header>
            {["80% developers weekly AI", "token ranking", "MeshClaw task", "burn more"].map((item, index) => (
              <div key={item}><span>{index + 1}</span>{item}</div>
            ))}
          </div>
          <div>
            <h2>tokenmaxxing</h2>
            <p>当“用了多少 AI”变成 KPI，组织优化的是指标，而不是真实产出。</p>
          </div>
        </section>
      )}

      {step === 5 && (
        <section className="cr-why">
          <div className="cr-stack">
            <span>算力成本</span>
            <i>+</i>
            <span>治理成本</span>
            <i>+</i>
            <span>错误成本</span>
          </div>
          <h2>“增强人”比“替代人”更安全</h2>
          <p>替代叙事会立刻要求企业把经济账算清楚。</p>
        </section>
      )}
    </div>
  );
}
