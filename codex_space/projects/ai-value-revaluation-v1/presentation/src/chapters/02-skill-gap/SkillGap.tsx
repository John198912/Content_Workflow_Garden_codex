import "./SkillGap.css";

const rows = [
  ["软件相关职业", 30],
  ["非软件职业", 26],
];

export default function SkillGap({ step }: { step: number }) {
  return (
    <section className="avg-scene">
      <div className="avg-ribbon">ANTHROPIC / CLAUDE CODE EXPERTISE</div>
      {step <= 1 && (
        <div className="avg-ledger">
          <div className="avg-big-num">40 万次</div>
          <p>真实 Claude Code 使用记录</p>
          <div className="avg-meta">
            <span>7 个月</span>
            <span>23.5 万用户</span>
            <span>真实协作痕迹</span>
          </div>
          {step === 1 && <b className="avg-stamp">NOT A SURVEY</b>}
        </div>
      )}
      {step >= 2 && step <= 4 && (
        <div className="avg-bars">
          <h1>{step === 2 ? "管理者略高于软件工程师" : "差距只有一个身位"}</h1>
          <div className="avg-manager">
            <span>管理者</span>
            <b>成功率略高</b>
            <span>软件工程师</span>
          </div>
          {step >= 3 && (
            <div className="avg-chart">
              {rows.map(([label, value]) => (
                <article key={label}>
                  <span>{label}</span>
                  <div>
                    <i style={{ width: `${Number(value) * 2.4}%` }} />
                  </div>
                  <b>{value}%</b>
                </article>
              ))}
            </div>
          )}
        </div>
      )}
      {step >= 5 && (
        <div className="avg-cards">
          <article className="avg-person">
            <span>非软件职业</span>
            <b>清楚要什么</b>
            <p>目标 / 标准 / 取舍</p>
          </article>
          <div className="avg-plus">+</div>
          <article className="avg-ai">
            <span>AI 执行</span>
            <b>补上动作</b>
            <p>代码 / 原型 / 修复</p>
          </article>
          {step === 6 && <footer>技术背景溢价正在变薄</footer>}
        </div>
      )}
    </section>
  );
}

