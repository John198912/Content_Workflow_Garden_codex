import type { ChapterStepProps } from "../../registry/types";
import { MaskReveal } from "../../components/MaskReveal";
import "./ChinaParadox.css";

/**
 * Chapter 7 · china-paradox — 中国悖论：三高并存
 * CSS prefix: .cp-   ·   5 steps (0–4)   ·   theme: newsroom-v2
 *
 * 动画差异化策略：
 *   step 0 — 数字计数器 tick + 竖向 clip 擦除 hero 标语
 *   step 1 — 双柱垂直生长图 + 标注弹出
 *   step 2 — 对比数字 stamp 弹出 + 水平生长条
 *   step 3 — 左右分栏从边缘滑入
 *   step 4 — MaskReveal 擦除 + letter-stagger 逐字
 */

const TRIPLE_HIGH = [
  { to: 83, suffix: "%", desc: "认为AI利大于弊", note: "全球最高", color: "ink" },
  { to: 59, suffix: "%", desc: "担心AI替代自己", note: "怕替代", color: "accent" },
  { to: 71, suffix: ".3%", desc: "担心AI诈骗与隐私", note: "怕诈骗", color: "accent" },
] as const;

const TRUST_HIGH = [
  { num: 68, label: "日常生活" },
  { num: 67, label: "教育学习" },
] as const;

const TRUST_LOW = [
  { num: 18, label: "金融服务" },
  { num: 18, label: "司法" },
] as const;

export default function ChinaParadox({ step }: ChapterStepProps) {
  /* ── step 0: 三高并存 — 数字计数 + clip 擦除 ── */
  if (step === 0) {
    return (
      <div className="cp-stage cp-triple-scene">
        <div className="cp-triple-header">
          <span className="cp-kicker">三高并存</span>
          <div className="rule cp-rule" />
          <span className="cp-source">Stanford HAI · 澎湃齐Lab</span>
        </div>
        <div className="cp-triple-numbers">
          {TRIPLE_HIGH.map((d, i) => (
            <div
              key={i}
              className={`cp-triple-row cp-wipe-down ${d.color === "accent" ? "cp-triple-row--warn" : ""}`}
              style={{ ["--i" as string]: String(i) }}
            >
              <span className={`hero-num cp-triple-num cp-${d.color} cp-num-pop`} style={{ ["--i" as string]: String(i) }}>
                {d.to}<span className="cp-triple-suffix">{d.suffix}</span>
              </span>
              <div className="cp-triple-meta">
                <p className={`cp-triple-desc cp-${d.color}`}>{d.desc}</p>
                <span className={`cp-triple-note cp-${d.color}`}>{d.note}</span>
              </div>
            </div>
          ))}
        </div>
        <div className="cp-triple-hero">
          <MaskReveal show delay={700} duration={800}>
            <h1 className="cp-hero-title"><span className="cp-accent">怕</span>AI不行，又<span className="cp-accent">怕</span>AI太行</h1>
          </MaskReveal>
          <p className="cp-hero-sub">使用率最高 · 乐观率最高 · <span className="v2-shimmer in">焦虑率也最高</span></p>
        </div>
      </div>
    );
  }

  /* ── step 1: 场景信任差距 — 双柱垂直生长 ── */
  if (step === 1) {
    return (
      <div className="cp-stage cp-trust-scene">
        <div className="cp-trust-header">
          <span className="cp-kicker">场景信任差距</span>
          <div className="rule cp-rule" />
          <span className="cp-source">对外经贸大学 × 中国人民大学</span>
        </div>
        <div className="cp-trust-body">
          <div className="cp-trust-chart">
            <div className="cp-trust-group">
              <span className="cp-trust-group-label">高信任场景</span>
              <div className="cp-trust-bars">
                {TRUST_HIGH.map((d, i) => (
                  <div
                    key={i}
                    className="cp-trust-bar-item cp-bar-rise"
                    style={{ ["--i" as string]: String(i) }}
                  >
                    <span className="hero-num cp-trust-bar-num cp-ink">{d.num}%</span>
                    <div className="cp-trust-bar-track">
                      <div
                        className="cp-trust-bar-fill cp-bar-ink"
                        style={{ ["--h" as string]: `${d.num}%` }}
                      />
                    </div>
                    <span className="cp-trust-bar-label">{d.label}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="cp-trust-divider">
              <span className="cp-trust-gap cp-gap-in">差近四倍</span>
            </div>
            <div className="cp-trust-group">
              <span className="cp-trust-group-label cp-accent">低信任场景</span>
              <div className="cp-trust-bars">
                {TRUST_LOW.map((d, i) => (
                  <div
                    key={i}
                    className="cp-trust-bar-item cp-bar-rise"
                    style={{ ["--i" as string]: String(i + 2) }}
                  >
                    <span className="hero-num cp-trust-bar-num cp-accent">{d.num}%</span>
                    <div className="cp-trust-bar-track">
                      <div
                        className="cp-trust-bar-fill cp-bar-accent"
                        style={{ ["--h" as string]: `${d.num}%` }}
                      />
                    </div>
                    <span className="cp-trust-bar-label">{d.label}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
          <p className="cp-trust-caption">小事随便用，大事自己来</p>
        </div>
      </div>
    );
  }

  /* ── step 2: Z世代 — stamp 弹出 + 水平生长条 ── */
  if (step === 2) {
    return (
      <div className="cp-stage cp-gen-scene">
        <div className="cp-gen-header">
          <span className="cp-kicker">Z世代报告</span>
          <div className="rule cp-rule" />
          <span className="cp-source">Soul 研究院</span>
        </div>
        <div className="cp-gen-body">
          <div className="cp-gen-compare">
            <div className="cp-gen-col cp-stamp-in" style={{ ["--i" as string]: "0" }}>
              <span className="hero-num cp-gen-num cp-ink">95.8%</span>
              <p className="cp-gen-label">工作学习中使用AI</p>
              <div className="cp-gen-bar-track">
                <div className="cp-gen-bar-fill cp-bar-ink" style={{ ["--w" as string]: "95.8%" }} />
              </div>
            </div>
            <div className="cp-gen-center cp-stamp-in" style={{ ["--i" as string]: "1" }}>
              <span className="cp-gen-vs">同时</span>
            </div>
            <div className="cp-gen-col cp-stamp-in" style={{ ["--i" as string]: "2" }}>
              <span className="hero-num cp-gen-num cp-accent">40%</span>
              <p className="cp-gen-label cp-accent">有明显的AI焦虑</p>
              <div className="cp-gen-bar-track">
                <div className="cp-gen-bar-fill cp-bar-accent" style={{ ["--w" as string]: "40%" }} />
              </div>
            </div>
          </div>
          <div className="cp-gen-conclusion">
            <MaskReveal show delay={900} duration={700}>
              <p className="cp-gen-conclusion-text">
                使用率最高、熟悉度最高的群体，<span className="cp-accent">焦虑感也最强</span>
              </p>
            </MaskReveal>
            <p className="cp-gen-sub">因为他们最清楚风险所在</p>
          </div>
        </div>
      </div>
    );
  }

  /* ── step 3: 东西方对比 — 左右分栏滑入 ── */
  if (step === 3) {
    return (
      <div className="cp-stage cp-ew-scene">
        <div className="cp-ew-header">
          <span className="cp-kicker">东西方悖论</span>
          <div className="rule cp-rule" />
        </div>
        <div className="cp-ew-body">
          <div className="cp-ew-col cp-ew-west cp-slide-left">
            <span className="cp-ew-tag">西方</span>
            <h2 className="cp-ew-quote cp-mute">「我还是不是人」</h2>
            <div className="cp-ew-rule" />
            <p className="cp-ew-desc">哲学层面</p>
            <p className="cp-ew-detail">人性 · 主体性 · 存在意义</p>
          </div>
          <div className="cp-ew-divider" />
          <div className="cp-ew-col cp-ew-china cp-slide-right">
            <span className="cp-ew-tag cp-accent">中国</span>
            <h2 className="cp-ew-quote cp-accent">「我还能不能赢」</h2>
            <div className="cp-ew-rule cp-ew-rule-accent" />
            <p className="cp-ew-desc">实用层面</p>
            <p className="cp-ew-detail">赚钱 · 失业 · 被时代抛下</p>
          </div>
        </div>
      </div>
    );
  }

  /* ── step 4: 共同点 — MaskReveal + letter-stagger ── */
  const commonChars = "被时代洪流裹着走".split("");
  return (
    <div className="cp-stage cp-common-scene">
      <div className="cp-common-watermark">共同</div>
      <div className="cp-common-content">
        <span className="cp-kicker cp-common-kicker">不管东方还是西方</span>
        <h1 className="cp-common-hero letter-stagger">
          {commonChars.map((ch, i) => (
            <span key={i} className="letter" style={{ ["--i" as string]: String(i) }}>
              {ch}
            </span>
          ))}
        </h1>
        <MaskReveal show delay={900} duration={800}>
          <p className="cp-common-sub">
            一边<span className="cp-accent">兴奋</span>，一边<span className="cp-accent">恐惧</span>
          </p>
        </MaskReveal>
      </div>
    </div>
  );
}
