import type { ChapterStepProps } from "../../registry/types";
import { MaskReveal } from "../../components/MaskReveal";
import "./FearLayers1.css";

/**
 * Chapter 3 · fear-layers-1 — 恐惧层次（上）
 * CSS prefix: .fl-   ·   7 steps (0–6)   ·   theme: newsroom-v2
 *
 * 动画差异化策略：
 *   step 0 — 八层堆叠逐个亮起（bottom→top stagger）
 *   step 1 — 数据行左滑入场（row slide）
 *   step 2 — SVG 天平绘制 + 标签淡入（path draw + fade）
 *   step 3 — 天平倾斜戳印 + 大字标语弹出（stamp + tilt）
 *   step 4 — 三行级联 + 概念框渐显（cascade + fade）
 *   step 5 — 双来源卡片对向滑入（slide from sides）
 *   step 6 — 对比柱竖向生长 + 戳印结论（bar grow + stamp）
 */

const LAYERS = [
  { num: 1, name: "经济恐惧", known: true },
  { num: 2, name: "安全恐惧", known: true },
  { num: 3, name: "认知恐惧", known: true },
  { num: 4, name: "?", known: false },
  { num: 5, name: "?", known: false },
  { num: 6, name: "?", known: false },
  { num: 7, name: "?", known: false },
  { num: 8, name: "?", known: false },
] as const;

const ECON_DATA = [
  { num: "56", suffix: "%", desc: "美国公众极度担心 AI 导致失业", source: "Pew Research", accent: false },
  { num: "9,200万", suffix: "", desc: "2025–2030 年岗位变动（多因素）", source: "世界经济论坛", accent: true },
  { num: "12×", suffix: "", desc: "中国 AI 岗位同比增长，传统岗冻结", source: "脉脉数据", accent: false },
] as const;

const SECURITY_DATA = [
  { num: "71", suffix: "%", desc: "认为 AI 会降低个人信息安全" },
  { num: "67", suffix: "%", desc: "不信任政府能有效监管 AI" },
  { num: "60", suffix: "%", desc: "不信任公司负责任地开发 AI" },
] as const;

export default function FearLayers1({ step }: ChapterStepProps) {
  /* ── step 0: 总引 — 八层堆叠逐个亮起 ── */
  if (step === 0) {
    return (
      <div className="fl-stage fl-layers-scene">
        <div className="fl-layers-header">
          <span className="fl-layers-kicker">八层原因</span>
          <div className="rule fl-rule" />
        </div>
        <h2 className="fl-layers-title fl-headline-in">
          不是<span className="fl-accent">一个</span>原因
        </h2>
        <div className="fl-layers-stack">
          {LAYERS.map((layer, i) => (
            <div
              key={layer.num}
              className={`fl-layer-bar ${layer.known ? "fl-layer-known" : "fl-layer-unknown"}`}
              style={{ ["--i" as string]: String(i) }}
            >
              <span className="fl-layer-num">{layer.num}</span>
              <span className="fl-layer-name">{layer.name}</span>
            </div>
          ))}
        </div>
        <p className="fl-layers-caption fl-stamp-in" style={{ ["--i" as string]: "8" }}>
          从下往上逐个亮起——工作恐惧下面还有东西
        </p>
      </div>
    );
  }

  /* ── step 1: 第1层经济恐惧 — 数据行 ── */
  if (step === 1) {
    return (
      <div className="fl-stage fl-econ-scene">
        <div className="fl-econ-header">
          <span className="fl-econ-kicker">第 1 层 · 经济恐惧</span>
          <div className="rule fl-rule" />
        </div>
        <h2 className="fl-econ-title fl-headline-in">「它会抢走我的工作」</h2>
        <div className="fl-econ-rows">
          {ECON_DATA.map((d, i) => (
            <div
              key={i}
              className="fl-econ-row fl-row-slide"
              style={{ ["--i" as string]: String(i) }}
            >
              <span className={`hero-num fl-econ-num ${d.accent ? "fl-num-accent" : ""}`}>
                {d.num}<span className="fl-econ-suffix">{d.suffix}</span>
              </span>
              <div className="fl-econ-info">
                <p className="fl-econ-desc">{d.desc}</p>
                <p className="fl-econ-source">{d.source}</p>
              </div>
            </div>
          ))}
        </div>
        <p className="fl-econ-note fl-stamp-in" style={{ ["--i" as string]: "3" }}>
          最容易被说出口的恐惧，也确实有数据支持
        </p>
      </div>
    );
  }

  /* ── step 2: 场域概念 — 天平可视化 ── */
  if (step === 2) {
    return (
      <div className="fl-stage fl-field-scene">
        <div className="fl-field-header">
          <span className="fl-field-kicker">布迪厄 · 场域理论</span>
          <div className="rule fl-rule" />
        </div>
        <h2 className="fl-field-title fl-headline-in">资本在重新定价</h2>
        <div className="fl-scale-wrap">
          <svg viewBox="0 0 400 240" className="fl-scale-svg fl-balance-tilt">
            <polygon points="200,120 180,180 220,180" fill="var(--text)" />
            <rect x="170" y="180" width="60" height="4" fill="var(--text)" />
            <line x1="80" y1="120" x2="320" y2="120" stroke="var(--text)" strokeWidth="2.5" className="fl-beam-draw" />
            <line x1="80" y1="120" x2="80" y2="150" stroke="var(--rule)" strokeWidth="1" className="fl-pan-fade" />
            <path d="M 55 150 Q 80 180 105 150" stroke="var(--text)" strokeWidth="1.5" fill="var(--surface-2)" className="fl-pan-fade" style={{ opacity: 0.5 }} />
            <line x1="320" y1="120" x2="320" y2="150" stroke="var(--rule)" strokeWidth="1" className="fl-pan-fade" />
            <path d="M 295 150 Q 320 180 345 150" stroke="var(--accent)" strokeWidth="2" fill="var(--accent-soft)" className="fl-pan-fade" />
          </svg>
          <div className="fl-scale-labels">
            <div className="fl-scale-label fl-scale-label--left fl-label-in" style={{ ["--i" as string]: "0" }}>
              <span className="fl-scale-name">人力资本</span>
              <span className="fl-scale-trend fl-trend-down">↓ 贬值</span>
              <span className="fl-scale-note">经验、技能、手艺</span>
            </div>
            <div className="fl-scale-label fl-scale-label--right fl-label-in" style={{ ["--i" as string]: "1" }}>
              <span className="fl-scale-name fl-accent">技术资本</span>
              <span className="fl-scale-trend fl-trend-up">↑ 升值</span>
              <span className="fl-scale-note">AI、数据、算力</span>
            </div>
          </div>
        </div>
        <p className="fl-field-quote fl-stamp-in" style={{ ["--i" as string]: "2" }}>
          你花了五年十年积累的「人力资本」正在相对贬值
        </p>
      </div>
    );
  }

  /* ── step 3: 关键区分 — 替代任务不是工作 ── */
  if (step === 3) {
    return (
      <div className="fl-stage fl-task-scene">
        <div className="fl-task-header">
          <span className="fl-task-kicker">关键区分</span>
          <div className="rule fl-rule" />
        </div>
        <div className="fl-task-layout">
          <div className="fl-task-scale fl-stamp-in" style={{ ["--i" as string]: "0" }}>
            <svg viewBox="0 0 400 240" className="fl-scale-svg">
              <polygon points="200,120 180,180 220,180" fill="var(--text)" />
              <rect x="170" y="180" width="60" height="4" fill="var(--text)" />
              <line x1="80" y1="95" x2="320" y2="145" stroke="var(--text)" strokeWidth="2.5" />
              <line x1="80" y1="95" x2="80" y2="125" stroke="var(--rule)" strokeWidth="1" />
              <path d="M 55 125 Q 80 155 105 125" stroke="var(--text-mute)" strokeWidth="1.5" fill="var(--surface-2)" />
              <line x1="320" y1="145" x2="320" y2="175" stroke="var(--rule)" strokeWidth="1" />
              <path d="M 295 175 Q 320 205 345 175" stroke="var(--accent)" strokeWidth="2" fill="var(--accent-soft)" />
            </svg>
            <div className="fl-task-scale-labels">
              <span className="fl-task-label fl-task-label--left">工作</span>
              <span className="fl-task-label fl-task-label--right fl-accent">任务</span>
            </div>
          </div>
          <div className="fl-task-text fl-stamp-in" style={{ ["--i" as string]: "1" }}>
            <h2 className="fl-task-title">替代<span className="fl-accent">任务</span></h2>
            <h2 className="fl-task-title fl-task-title--sub">不是工作</h2>
            <p className="fl-task-desc">
              大多数工作是一组任务的组合。你的工作不会被 AI 整体替代——
              但如果你不主动分辨哪些任务可以交给 AI，被动等待的结果确实可能是被淘汰。
            </p>
          </div>
        </div>
      </div>
    );
  }

  /* ── step 4: 第2层安全恐惧 — 三行级联 + 概念框 ── */
  if (step === 4) {
    return (
      <div className="fl-stage fl-sec-scene">
        <div className="fl-sec-header">
          <span className="fl-sec-kicker">第 2 层 · 安全与隐私恐惧</span>
          <div className="rule fl-rule" />
        </div>
        <h2 className="fl-sec-title fl-headline-in">「我不信任掌握 AI 的人」</h2>
        <div className="fl-sec-rows">
          {SECURITY_DATA.map((d, i) => (
            <div
              key={i}
              className="fl-sec-row fl-stamp-in"
              style={{ ["--i" as string]: String(i) }}
            >
              <span className="hero-num fl-sec-num">
                {d.num}<span className="fl-sec-suffix">{d.suffix}</span>
              </span>
              <p className="fl-sec-desc">{d.desc}</p>
            </div>
          ))}
        </div>
        <div className="fl-concept-box fl-stamp-in" style={{ ["--i" as string]: "3" }}>
          <span className="fl-concept-tag">Zuboff · 哈佛商学院</span>
          <h3 className="fl-concept-title">监控资本主义</h3>
          <p className="fl-concept-text">
            你的行为数据不是副产品——<span className="fl-accent">你的行为数据就是产品</span>
          </p>
        </div>
      </div>
    );
  }

  /* ── step 5: 第3层认知恐惧 — 双来源卡片 ── */
  if (step === 5) {
    return (
      <div className="fl-stage fl-cog-scene">
        <div className="fl-cog-header">
          <span className="fl-cog-kicker">第 3 层 · 认知能力恐惧</span>
          <div className="rule fl-rule" />
        </div>
        <h2 className="fl-cog-title fl-headline-in">「我怕我自己变笨」</h2>
        <div className="fl-cog-cards">
          <div className="fl-cog-card fl-cog-card--left">
            <MaskReveal show delay={400} duration={700}>
              <span className="fl-cog-source">Scientific American · 2026.04</span>
            </MaskReveal>
            <h3 className="fl-cog-quote">
              摩擦是学习的<span className="fl-accent">必要条件</span>
            </h3>
            <p className="fl-cog-body">
              AI 正在系统性侵蚀人类最重要的技能——批判性思维、创造力、自主决策。AI 消除摩擦的行为，天然与深度学习对立。
            </p>
          </div>
          <div className="fl-cog-card fl-cog-card--right">
            <MaskReveal show delay={400} duration={700}>
              <span className="fl-cog-source">EDUCAUSE Review</span>
            </MaskReveal>
            <h3 className="fl-cog-quote fl-accent">更好的结果，更糟的思考</h3>
            <p className="fl-cog-body">
              学生用 AI 写的论文确实更好了，但他们学到的东西更少了。
            </p>
          </div>
        </div>
        <p className="fl-cog-paradox fl-stamp-in" style={{ ["--i" as string]: "2" }}>
          论文更好了，学习更少了——<span className="fl-accent">这就是 AI 辅助的悖论</span>
        </p>
      </div>
    );
  }

  /* ── step 6: 认知分化 — 对比柱 ── */
  return (
    <div className="fl-stage fl-div-scene">
      <div className="fl-div-header">
        <span className="fl-div-kicker">认知分化 · Pew + 中国数据</span>
        <div className="rule fl-rule" />
      </div>
      <div className="fl-div-stat fl-headline-in">
        <span className="hero-num fl-div-stat-num">53%</span>
        <span className="fl-div-stat-desc">认为 AI 会让创造性思维能力变差</span>
      </div>
      <div className="fl-div-chart">
        <div className="fl-div-bar-group fl-stamp-in" style={{ ["--i" as string]: "0" }}>
          <span className="hero-num fl-div-bar-num fl-accent">20%</span>
          <div className="fl-div-bar-track">
            <div className="fl-div-bar-fill fl-bar-accent" style={{ ["--h" as string]: "40%" }} />
          </div>
          <span className="fl-div-bar-label">低收入家庭</span>
          <span className="fl-div-bar-note">用 AI 完成大部分作业</span>
        </div>
        <div className="fl-div-vs fl-stamp-in" style={{ ["--i" as string]: "1" }}>
          <span className="fl-div-vs-text">3倍</span>
          <span className="fl-div-vs-sub">差距</span>
        </div>
        <div className="fl-div-bar-group fl-stamp-in" style={{ ["--i" as string]: "2" }}>
          <span className="hero-num fl-div-bar-num">7%</span>
          <div className="fl-div-bar-track">
            <div className="fl-div-bar-fill fl-bar-mute" style={{ ["--h" as string]: "14%" }} />
          </div>
          <span className="fl-div-bar-label">高收入家庭</span>
          <span className="fl-div-bar-note">用 AI 完成大部分作业</span>
        </div>
      </div>
      <p className="fl-div-conclusion fl-stamp-in" style={{ ["--i" as string]: "3" }}>
        AI 可能不是弥合教育差距的工具，而是<span className="fl-accent">认知分化的加速器</span>
      </p>
    </div>
  );
}
