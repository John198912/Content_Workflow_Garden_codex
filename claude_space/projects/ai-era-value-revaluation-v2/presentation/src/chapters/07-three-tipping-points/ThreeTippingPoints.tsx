import { MaskReveal } from "../../components/MaskReveal";
import type { ChapterStepProps } from "../../registry/types";
import "./ThreeTippingPoints.css";

export default function ThreeTippingPoints({ step }: ChapterStepProps) {
  /* Step 0 — overview three layers */
  if (step === 0) {
    return (
      <div className="tp-scene">
        <header className="tp-masthead">
          <span className="tp-kicker">THE TIPPING POINTS</span>
        </header>
        <hr className="rule" />
        <div className="tp-overview">
          <div className="tp-layer-card tp-layer-done">
            <span className="tp-layer-status">到 达</span>
            <span className="tp-layer-name">能力层面</span>
            <span className="tp-layer-sig">编程可补足 · 判断力不可补足</span>
          </div>
          <div className="tp-layer-card tp-layer-turning">
            <span className="tp-layer-status">转折中</span>
            <span className="tp-layer-name">叙事层面</span>
            <span className="tp-layer-sig">从"替代"到"放大独特性"</span>
          </div>
          <div className="tp-layer-card tp-layer-close">
            <span className="tp-layer-status">接近 · 有张力</span>
            <span className="tp-layer-name">经济层面</span>
            <span className="tp-layer-sig">降价大方向 · IPO反向压力</span>
          </div>
        </div>
      </div>
    );
  }

  /* Step 1 — capability layer */
  if (step === 1) {
    return (
      <div className="tp-scene">
        <header className="tp-masthead">
          <span className="tp-kicker">能力层面 · 拐点已到</span>
        </header>
        <hr className="rule" />
        <div className="tp-detail">
          <div className="tp-detail-row">
            <span className="tp-detail-num">5%</span>
            <span className="tp-detail-text">编程能力可被AI补足——成功率仅差5个百分点</span>
          </div>
          <div className="tp-detail-row">
            <span className="tp-detail-num">2-5×</span>
            <span className="tp-detail-text">领域判断力无法被补足——专家产出是新手2到5倍</span>
          </div>
          <div className="tp-detail-row">
            <span className="tp-detail-num">-26.3%</span>
            <span className="tp-detail-text">可被总结的知识商业价值正在蒸发</span>
          </div>
        </div>
      </div>
    );
  }

  /* Step 2 — core question */
  if (step === 2) {
    return (
      <div className="tp-scene tp-center">
        <div className="tp-question-block">
          <h1 className="tp-question-h">
            <MaskReveal show duration={1200}>
              <span>你花最多时间精进的能力</span>
            </MaskReveal>
          </h1>
          <h1 className="tp-question-h">
            <MaskReveal show delay={500} duration={1200}>
              <span className="tp-accent">AI三秒能回答？</span>
            </MaskReveal>
          </h1>
          <h1 className="tp-question-h">
            <MaskReveal show delay={800} duration={1200}>
              <span>还是需要泡了五年的人判断？</span>
            </MaskReveal>
          </h1>
        </div>
      </div>
    );
  }

  /* Step 3 — narrative layer */
  if (step === 3) {
    return (
      <div className="tp-scene tp-center">
        <div className="tp-narrative">
          <div className="tp-narr-before" style={{ opacity: 0.35 }}>
            <span className="tp-narr-label">旧叙事</span>
            <span className="tp-narr-text">"AI会替代创作者吗"</span>
          </div>
          <div className="tp-narr-arrow">
            <svg viewBox="0 0 40 40" width="40" height="40">
              <line x1="0" y1="20" x2="30" y2="20" stroke="var(--accent)" strokeWidth="3" />
              <polygon points="30,20 20,14 20,26" fill="var(--accent)" />
            </svg>
          </div>
          <div className="tp-narr-after">
            <span className="tp-narr-label">新叙事</span>
            <span className="tp-narr-text tp-accent">"AI如何放大你的独特性"</span>
            <span className="tp-narr-src">Adobe · 16000真实创作者表达</span>
          </div>
        </div>
        <p className="tp-note tp-center-text">
          你用来定义自己价值的那套话语，是不是也该更新了？
        </p>
      </div>
    );
  }

  /* Step 4 — economic layer */
  if (step === 4) {
    return (
      <div className="tp-scene tp-center">
        <div className="tp-econ-block">
          <h2 className="tp-econ-h">
            <MaskReveal show duration={900}>
              <span>接近拐点，但有反向张力</span>
            </MaskReveal>
          </h2>
          <div className="tp-econ-vis">
            <svg viewBox="0 0 400 120" className="tp-econ-svg">
              <path d="M40,60 C120,60 160,20 200,35 S260,55 300,40 S360,50 380,35"
                fill="none" stroke="var(--accent)" strokeWidth="3" strokeLinecap="round" />
              <text x="380" y="30" textAnchor="middle" className="tp-econ-label" fill="var(--accent)">工具变便宜</text>
              <text x="220" y="15" textAnchor="middle" className="tp-econ-label" fill="var(--text-mute)">IPO→涨价压力</text>
            </svg>
          </div>
          <p className="tp-econ-sub">
            OpenAI每赚1块花1.6 · Anthropic已季度盈利<br />
            开源+中国模型+双雄竞争 → 大方向成立 · 路径不是直线
          </p>
        </div>
      </div>
    );
  }

  /* Step 5 — summary */
  if (step === 5) {
    return (
      <div className="tp-scene tp-center">
        <div className="tp-summary">
          <h2 className="tp-summary-h">
            <MaskReveal show duration={900}>
              <span>路径有起伏</span>
            </MaskReveal>
          </h2>
          <h2 className="tp-summary-h">
            <MaskReveal show delay={400} duration={900}>
              <span className="tp-accent">方向没问题</span>
            </MaskReveal>
          </h2>
        </div>
      </div>
    );
  }

  /* Step 6 — transition: what to do */
  return (
    <div className="tp-scene tp-center">
      <div className="tp-next">
        <div className="tp-kicker">FINALLY</div>
        <h2 className="tp-next-h">
          <MaskReveal show duration={900}>
            <span>今晚可以做的事</span>
          </MaskReveal>
        </h2>
        <hr className="rule" />
        <p className="tp-next-sub">
          假设你是Marcus——干了五年以上，在想"我的经验还值钱吗？"<br />
          或者你是Lily——刚起步两三年，焦虑"该学编程还是深耕领域？"
        </p>
      </div>
    </div>
  );
}
