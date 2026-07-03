import "./ThinkingFormat.css";

const dossiers = [
  ["增强", "缩编", "两套语言正在分裂"],
  ["400", "Groupon", "最多裁员，约 23%"],
  ["1000", "Wix", "史上最大规模，约 20%"],
  ["11.5 万+", "科技行业", "2026 年 5 月前技术裁员"],
  ["12.4 万", "逼近去年全年", "Meta / 亚马逊 / Snap 列出 AI 驱动"],
  ["FACT CHECK", "SentinelOne", "不能粗暴算给 AI 替代"],
  ["8%", "真实主因", "增长放缓 + 竞争压力"],
  ["99%", "Mercer", "高管预期两年内带来裁员"],
  ["32%", "协作信心", "员工状态 66% → 44%"],
  ["预算表", "缩编", "人话翻译"],
];

export default function ThinkingFormat({ step }: { step: number }) {
  const [num, title, body] = dossiers[Math.min(step, dossiers.length - 1)]!;

  return (
    <div className="tf2-scene">
      <section className="tf2-layout">
        <aside>
          <span>企业档案墙</span>
          <b>{num}</b>
        </aside>
        <main>
          <h2>{title}</h2>
          <p>{body}</p>
          <div className="tf2-wall">
            {dossiers.slice(1, 9).map(([n, t], index) => (
              <article key={t} className={index <= Math.max(step - 1, 0) ? "is-on" : ""}>
                <b>{n}</b>
                <span>{t}</span>
              </article>
            ))}
          </div>
        </main>
      </section>
    </div>
  );
}
