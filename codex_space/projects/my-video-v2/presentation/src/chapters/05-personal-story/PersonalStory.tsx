import "./PersonalStory.css";

const steps = [
  ["伪命题", "测量 AI 抢了多少工作"],
  ["5 月 24 日", "《预测 AI 会冲击哪些工作》"],
  ["几乎全是扯淡", "中文主引文"],
  ["三个测试", "报纸 / 网约车 / 注册会计师"],
  ["报纸测试", "能预测互联网摧毁新闻业商业模式吗？"],
  ["网约车测试", "1995 年能预测出租车行业被改写吗？"],
  ["CPA 测试", "自动化百年，数量为何反增？"],
  ["需求换形", "工具变便宜，需求会扩张"],
  ["耶鲁发现", "构成和失业时长没有显著变化"],
  ["问题太窄", "不是替代一个岗位"],
  ["系统重构", "流水线 / SOP / 大模型"],
];

export default function PersonalStory({ step }: { step: number }) {
  const [title, body] = steps[Math.min(step, steps.length - 1)]!;

  return (
    <div className="ps2-scene">
      <section className="ps2-layout">
        <main>
          <span>预测模型压力测试</span>
          <h2>{title}</h2>
          <p>{body}</p>
        </main>
        <aside className={`ps2-visual ps2-v-${Math.min(step, 10)}`}>
          <div className="ps2-paper"><i /><i /><i /></div>
          <div className="ps2-map"><b /><b /><b /></div>
          <div className="ps2-bars"><i /><i /><i /><i /></div>
        </aside>
      </section>
    </div>
  );
}
