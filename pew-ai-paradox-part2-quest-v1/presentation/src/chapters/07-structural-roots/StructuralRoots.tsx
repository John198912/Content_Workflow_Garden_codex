import "./StructuralRoots.css";

export default function StructuralRoots({ step }: { step: number }) {
  return (
    <div className="sr-stage">
      {step === 0 && <TransitionScene />}
      {step === 1 && <RiteOfPassageScene />}
      {step === 2 && <TooFastScene />}
      {step === 3 && <ClockScene />}
      {step === 4 && <NarrativeTearScene />}
      {step === 5 && <YouthParadoxScene />}
      {step === 6 && <TokenScene />}
      {step === 7 && <SummaryScene />}
    </div>
  );
}

/* ── Step 0: 转场 ── */
function TransitionScene() {
  return (
    <div className="sr-transition">
      <div className="sr-converge-lines">
        <span className="sr-converge-line" />
        <span className="sr-converge-line" />
        <span className="sr-converge-line" />
        <span className="sr-converge-line" />
        <span className="sr-converge-line" />
      </div>
      <h2 className="sr-transition-question">
        但为什么是<span className="sr-accent">2026年</span>？
      </h2>
      <p className="sr-transition-answer">
        因为这个矛盾，在现在变得如此尖锐。
      </p>
      <div className="sr-transition-rule" />
      <p className="sr-transition-forces">
        <span className="sr-accent">五种结构力量</span>，在同一个时间窗口汇聚了。
      </p>
    </div>
  );
}

/* ── Step 1: 范·赫内普 通过仪式 ── */
function RiteOfPassageScene() {
  return (
    <div className="sr-rite">
      <div className="sr-rite-header">
        <span className="sr-rite-num">第一种</span>
        <span className="sr-rite-title">集体阈限期</span>
      </div>
      <div className="sr-rite-name">
        <span className="sr-rite-name-cn">范·赫内普</span>
        <span className="sr-rite-name-en">van Gennep</span>
      </div>
      <div className="sr-rite-sub">荷兰人类学家 · 1909 · "通过仪式"</div>
      <div className="sr-rite-stages">
        <div className="sr-rite-stage sr-rite-stage-done">
          <span className="sr-rite-stage-label">分离</span>
          <span className="sr-rite-stage-desc">旧身份失效</span>
        </div>
        <span className="sr-rite-arrow">→</span>
        <div className="sr-rite-stage sr-rite-stage-liminal">
          <span className="sr-rite-stage-label">阈限</span>
          <span className="sr-rite-stage-desc">新身份未成形</span>
        </div>
        <span className="sr-rite-arrow">→</span>
        <div className="sr-rite-stage sr-rite-stage-future">
          <span className="sr-rite-stage-label">融入</span>
          <span className="sr-rite-stage-desc">???</span>
        </div>
      </div>
      <div className="sr-rite-timeline">
        <div className="sr-rite-timeline-track" />
        <div className="sr-rite-timeline-nodes">
          <div className="sr-rite-timeline-node sr-rite-timeline-node-done" />
          <div className="sr-rite-timeline-node sr-rite-timeline-node-liminal">
            <span className="sr-rite-timeline-here">你在这里</span>
          </div>
          <div className="sr-rite-timeline-node sr-rite-timeline-node-future" />
        </div>
      </div>
      <p className="sr-rite-note">
        整个社会，处于集体阈限期。
      </p>
    </div>
  );
}

/* ── Step 2: 63% 太快 ── */
function TooFastScene() {
  return (
    <div className="sr-fast">
      <div className="sr-fast-source">Pew Research</div>
      <div className="sr-fast-hero">
        <span className="sr-fast-num">63</span>
        <span className="sr-fast-unit">%</span>
      </div>
      <div className="sr-fast-label">的人觉得AI"太快"</div>
      <div className="sr-fast-rule" />
      <p className="sr-fast-punch">
        这不是保守。<br />
        这是人类对阈限期被人为压缩的<span className="sr-accent">本能抗议</span>。
      </p>
      <p className="sr-fast-quote">
        身份建构，需要一代人的时间。<br />
        技术不给这个时间。
      </p>
    </div>
  );
}

/* ── Step 3: 技术时钟 vs 人类时钟 ── */
function ClockScene() {
  return (
    <div className="sr-clock">
      <div className="sr-clock-header">
        <span className="sr-clock-num">第二种</span>
        <span className="sr-clock-title">技术时钟 vs 人类时钟</span>
      </div>
      <div className="sr-clock-compare">
        <div className="sr-clock-side sr-clock-side-tech">
          <div className="sr-clock-name">技术系统</div>
          <div className="sr-clock-cycle">月</div>
          <div className="sr-clock-desc">效率最大化 · 自我驱动</div>
        </div>
        <div className="sr-clock-vs">vs</div>
        <div className="sr-clock-side sr-clock-side-human">
          <div className="sr-clock-name">人类社会</div>
          <div className="sr-clock-cycle">代</div>
          <div className="sr-clock-desc">意义协商 · 缓慢演进</div>
        </div>
      </div>
      <p className="sr-clock-punch">
        两个月，和一代人，放进同一个房间——<br />
        它们从来没有可能同步。
      </p>
    </div>
  );
}

/* ── Step 4: 双重叙事撕裂 ── */
function NarrativeTearScene() {
  return (
    <div className="sr-narrative">
      <div className="sr-narrative-header">
        <span className="sr-narrative-num">第三种</span>
        <span className="sr-narrative-title">双重叙事撕裂</span>
      </div>
      <div className="sr-narrative-voices">
        <div className="sr-narrative-voice">
          <span className="sr-narrative-who">AI公司CEO</span>
          <span className="sr-narrative-what">"AI是人类未来"</span>
        </div>
        <div className="sr-narrative-voice">
          <span className="sr-narrative-who">你转发的文章</span>
          <span className="sr-narrative-what">"四成岗位消失"</span>
        </div>
        <div className="sr-narrative-voice">
          <span className="sr-narrative-who">工作群通知</span>
          <span className="sr-narrative-what">"AI培训考核，截止周五"</span>
        </div>
      </div>
      <div className="sr-narrative-bourdieu">
        <span className="sr-narrative-bourdieu-name">布迪厄</span>
        <span className="sr-narrative-bourdieu-text">
          不是有人在撒谎——是不同的位置，看到不同的"真实"。
        </span>
      </div>
    </div>
  );
}

/* ── Step 5: 韩炳哲 + 48% ── */
function YouthParadoxScene() {
  return (
    <div className="sr-youth">
      <div className="sr-youth-header">
        <span className="sr-youth-num">第四种</span>
        <span className="sr-youth-title">倦怠社会的AI困境</span>
      </div>
      <div className="sr-youth-data">
        <div className="sr-youth-num-big">48<span className="sr-youth-unit">%</span></div>
        <div className="sr-youth-label">年轻人预期AI负面影响</div>
      </div>
      <div className="sr-youth-han">
        <span className="sr-youth-han-name">韩炳哲</span>
        <span className="sr-youth-han-text">
          年轻人使用最多，害怕也最多。不是不懂技术——恰恰因为最懂技术，所以最快到达撞墙点。
        </span>
      </div>
      <p className="sr-youth-punch">
        这不是悲观主义。是<span className="sr-accent">觉醒的速度</span>，超过了技术的速度。
      </p>
    </div>
  );
}

/* ── Step 6: 赵汀阳 token化 ── */
function TokenScene() {
  return (
    <div className="sr-token">
      <div className="sr-token-header">
        <span className="sr-token-num">第五种</span>
        <span className="sr-token-title">Token的源头在转移</span>
      </div>
      <div className="sr-token-name">
        <span className="sr-token-name-cn">赵汀阳</span>
        <span className="sr-token-name-sub">中国当代哲学家</span>
      </div>
      <div className="sr-token-flow">
        <span className="sr-token-flow-particle" />
        <span className="sr-token-flow-particle" />
        <span className="sr-token-flow-particle" />
      </div>
      <div className="sr-token-insight">
        AI能处理一切可以被"token化"的东西。<br />
        但驱动token化的动机、选择哪些经验值得被token化、<br />
        以及赋予什么意义——这些本来是<span className="sr-accent">人的领域</span>。
      </div>
      <p className="sr-token-punch">
        "token化的动机"，正在从你手中，滑向AI系统。<br />
        你不是在"用AI"。你是在参与一场规则不由你定的游戏。
      </p>
    </div>
  );
}

/* ── Step 7: 总结 ── */
function SummaryScene() {
  return (
    <div className="sr-summary">
      <div className="sr-summary-rule" />
      <div className="sr-summary-list">
        <span className="sr-summary-item">八层恐惧</span>
        <span className="sr-summary-dot">·</span>
        <span className="sr-summary-item">六股推力</span>
        <span className="sr-summary-dot">·</span>
        <span className="sr-summary-item">三种心理机制</span>
        <span className="sr-summary-dot">·</span>
        <span className="sr-summary-item">五种结构根源</span>
      </div>
      <p className="sr-summary-text">
        "同时用AI和反AI"，不是你的心理有问题。<br />
        你在应对一个<span className="sr-accent">多层叠加的过度时代</span>。
      </p>
      <div className="sr-summary-rule" />
    </div>
  );
}
