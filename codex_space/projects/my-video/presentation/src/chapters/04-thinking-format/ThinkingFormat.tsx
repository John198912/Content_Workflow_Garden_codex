import "./ThinkingFormat.css";

const mercer = [
  ["99%", "预期 AI 两年内带来裁员"],
  ["98%", "规划 AI 组织重构"],
  ["32%", "相信团队能玩转协作"],
  ["66→44%", "员工状态良好比例下跌"],
];

export default function ThinkingFormat({ step }: { step: number }) {
  return (
    <div className="tf-scene">
      {step === 0 && (
        <section className="tf-split">
          <div className="tf-column">
            <span>PUBLIC LANGUAGE</span>
            <h2>增强</h2>
            <p>AI 公司对外语言变温和</p>
          </div>
          <div className="tf-column is-budget">
            <span>BUDGET LINE</span>
            <h2>缩编</h2>
            <p>企业客户的算盘没变软</p>
          </div>
        </section>
      )}

      {step === 1 && (
        <section className="tf-company">
          <div className="tf-number hero-num">400</div>
          <div className="tf-dossier">
            <span>GROUPON · PROJECT FOUNDRY</span>
            <h2>最多裁员 23%</h2>
            <p>重建为 AI-native 公司。</p>
          </div>
        </section>
      )}

      {step === 2 && (
        <section className="tf-company">
          <div className="tf-number hero-num">1000</div>
          <div className="tf-dossier">
            <span>WIX · LARGEST CUT</span>
            <h2>约 20% 员工</h2>
            <p>AI 能力演进 + 谢克尔升值导致人力成本上涨。</p>
          </div>
        </section>
      )}

      {step === 3 && (
        <section className="tf-industry">
          <div>
            <span>TECH LAYOFFS · 2026 YTD</span>
            <h2>11.5 万+</h2>
            <p>逼近 2025 全年 12.4 万。</p>
          </div>
          <div className="tf-bar"><i /></div>
          <aside>Meta / Amazon / Snap: AI listed as a driver</aside>
        </section>
      )}

      {step === 4 && (
        <section className="tf-correction">
          <aside>
            <div className="tf-redline">FACT CHECK</div>
            <h2>SentinelOne<br />不能粗暴算进 AI 替代</h2>
          </aside>
          <div className="tf-correction-ledger">
            <article className="is-wrong">
              <span>错误归因</span>
              <b>AI 替代人力</b>
            </article>
            <article>
              <span>真实主因</span>
              <b>增长放缓 + 竞争压力</b>
            </article>
            <p>约 8% 裁员主因来自 Palo Alto、CrowdStrike 的挤压，不是 AI 增效替代人。</p>
          </div>
        </section>
      )}

      {step === 5 && (
        <section className="tf-mercer">
          <header>
            <span>MERCER 2026 · GLOBAL TALENT TRENDS</span>
            <h2>高管知道自己要重构组织</h2>
          </header>
          <aside className="tf-mercer-sample">
            <b>825</b>
            <span>C-SUITE EXECUTIVES</span>
          </aside>
          <div className="tf-mercer-grid">
            {mercer.map(([num, label]) => (
              <article key={num}>
                <b>{num}</b>
                <p>{label}</p>
              </article>
            ))}
          </div>
        </section>
      )}

      {step === 6 && (
        <section className="tf-translation">
          <div className="tf-ledger">
            <span>嘴上</span>
            <b>增强</b>
            <span>预算表</span>
            <b className="is-red">缩编</b>
          </div>
          <h2>翻译成人话</h2>
          <p>老板们嘴上谈增强，预算表上写的是缩编。</p>
        </section>
      )}
    </div>
  );
}
