import type { CSSProperties } from "react";
import type { ChapterStepProps } from "../../registry/types";
import { MaskReveal } from "../../components/MaskReveal";
import "./DataSplit.css";

/**
 * Chapter 2 · data-split — 数据分裂
 * CSS prefix: .ds-   ·   6 steps (0–5)   ·   theme: newsroom-v2
 *
 * 动画差异化策略：
 *   step 0 — 双卡片对比 + SVG 趋势线交叉绘制
 *   step 1 — 水平条生长 + v2-counter 数字计数
 *   step 2 — 双柱竖向生长 + 差距标注戳印弹出
 *   step 3 — SVG 下降路径自绘 + 数据点弹出
 *   step 4 — 2×2 网格卡片级联 + 数字弹出
 *   step 5 — letter-stagger 逐字排版 + MaskReveal 擦除
 */

const US_STATS = [
  { num: 49, suffix: "%", desc: "正在使用 AI 聊天机器人", color: "ink" },
  { num: 52, suffix: "%", desc: "对 AI 更担忧而非兴奋", color: "accent" },
  { num: 10, suffix: "%", desc: "对 AI 更兴奋而非担忧", color: "mute" },
] as const;

const EXPERT_GAP = [
  { domain: "医疗领域", expert: 84, public: 44, gap: 40 },
  { domain: "工作方式", expert: 73, public: 23, gap: 50 },
] as const;

const CHINA_CARDS = [
  { num: "83", suffix: "%", desc: "认为 AI 利大于弊", tag: "乐观率", color: "ink" },
  { num: "59", suffix: "%", desc: "担心 AI 替代自己的工作", tag: "替代焦虑", color: "accent" },
  { num: "71.3", suffix: "%", desc: "担心 AI 被用于诈骗和隐私窃取", tag: "安全焦虑", color: "accent" },
  { num: "93", suffix: "%", desc: "职场人已在工作中使用 AI", tag: "使用率", color: "ink" },
] as const;

export default function DataSplit({ step }: ChapterStepProps) {
  /* ── step 0: 规律打破 — 双卡片对比 + 趋势线交叉 ── */
  if (step === 0) {
    return (
      <div className="ds-stage ds-break-scene">
        <div className="ds-break-header">
          <span className="ds-break-kicker">规律打破</span>
          <div className="rule ds-rule" />
        </div>
        <div className="ds-break-grid">
          {/* 左：智能手机 — 真香 */}
          <div className="ds-break-card ds-break-card--phone ds-card-rise" style={{ ["--i" as string]: "0" }}>
            <div className="ds-break-card-tag">智能手机</div>
            <svg viewBox="0 0 200 100" className="ds-break-svg">
              <path d="M 20 20 Q 100 50 180 80" stroke="var(--text)" strokeWidth="2.5" fill="none" className="ds-path-draw" />
              <circle cx="20" cy="20" r="4" fill="var(--text)" className="ds-dot-pop" style={{ ["--i" as string]: "0" }} />
              <circle cx="180" cy="80" r="4" fill="var(--text)" className="ds-dot-pop" style={{ ["--i" as string]: "1" }} />
            </svg>
            <p className="ds-break-card-verdict">
              焦虑 <span className="ds-arrow-down">↓</span> 信任 <span className="ds-arrow-up">↑</span>
            </p>
            <p className="ds-break-card-note">用着用着就真香了</p>
          </div>
          {/* 右：AI — 规律打破 */}
          <div className="ds-break-card ds-break-card--ai ds-card-rise" style={{ ["--i" as string]: "1" }}>
            <div className="ds-break-card-tag ds-accent">AI</div>
            <svg viewBox="0 0 200 100" className="ds-break-svg">
              <path d="M 20 80 Q 100 50 180 15" stroke="var(--text)" strokeWidth="2.5" fill="none" className="ds-path-draw" />
              <path d="M 20 90 Q 100 55 180 25" stroke="var(--accent)" strokeWidth="2.5" fill="none" strokeDasharray="5 4" className="ds-path-draw" />
              <circle cx="180" cy="15" r="4" fill="var(--text)" className="ds-dot-pop" style={{ ["--i" as string]: "2" }} />
              <circle cx="180" cy="25" r="4" fill="var(--accent)" className="ds-dot-pop" style={{ ["--i" as string]: "3" }} />
            </svg>
            <p className="ds-break-card-verdict ds-accent">
              使用率 ↑ 恐惧率 ↑
            </p>
            <p className="ds-break-card-note">同步攀升，不是此消彼长</p>
          </div>
        </div>
        <p className="ds-break-conclusion ds-stamp-in" style={{ ["--i" as string]: "2" }}>
          <span className="ds-strike">用得越多越信任</span>
          <span className="ds-accent ds-mark">✗</span>
        </p>
      </div>
    );
  }

  /* ── step 1: 美国数据三组 — 水平条 + hero-num ── */
  if (step === 1) {
    return (
      <div className="ds-stage ds-us-scene">
        <div className="ds-us-masthead">
          <div className="ds-us-masthead-left">
            <span className="ds-us-kicker">美国 · 全球调查</span>
            <span className="ds-us-source">Pew Research Center</span>
          </div>
          <span className="hero-num ds-us-sample">n=5,119</span>
        </div>
        <div className="rule rule-grow in ds-us-rule" />
        <h2 className="ds-us-headline ds-headline-in">美国人怎么看 AI</h2>
        <div className="ds-us-rows">
          {US_STATS.map((d, i) => (
            <div
              key={i}
              className="ds-us-row ds-row-slide"
              style={{ ["--i" as string]: String(i) }}
            >
              <span
                className="v2-counter in hero-num ds-us-num"
                aria-label={`${d.num}${d.suffix}`}
                style={{
                  "--counter-from": "0",
                  "--counter-to": d.num,
                  "--counter-suffix": d.suffix,
                  "--counter-dur": "1600ms",
                } as CSSProperties}
              >
                <span className="ds-num-fallback">{d.num}{d.suffix}</span>
              </span>
              <div className="ds-us-bar-track">
                <div
                  className={`ds-us-bar-fill ds-bar-${d.color}`}
                  style={{ ["--w" as string]: `${d.num}%` }}
                />
              </div>
              <p className={`ds-us-desc ds-${d.color}`}>{d.desc}</p>
            </div>
          ))}
        </div>
        <p className="ds-us-caption">使用率低于担忧率，兴奋率几乎可以忽略</p>
      </div>
    );
  }

  /* ── step 2: 专家vs公众鸿沟 — 双柱对比图 ── */
  if (step === 2) {
    return (
      <div className="ds-stage ds-gap-scene">
        <div className="ds-gap-header">
          <span className="ds-gap-kicker">Stanford HAI · 专家 vs 公众</span>
          <div className="rule ds-rule" />
        </div>
        <h2 className="ds-gap-title ds-headline-in">认知鸿沟</h2>
        <div className="ds-gap-chart">
          {EXPERT_GAP.map((d, i) => (
            <div
              key={i}
              className="ds-gap-group ds-stamp-in"
              style={{ ["--i" as string]: String(i) }}
            >
              <p className="ds-gap-domain">{d.domain}</p>
              <div className="ds-gap-bars">
                <div className="ds-gap-bar-col">
                  <span className="hero-num ds-gap-num ds-ink">{d.expert}%</span>
                  <div className="ds-gap-bar-track">
                    <div
                      className="ds-gap-bar-fill ds-bar-expert"
                      style={{ ["--h" as string]: `${d.expert}%` }}
                    />
                  </div>
                  <span className="ds-gap-label">AI 专家</span>
                </div>
                <div className="ds-gap-bar-col">
                  <span className="hero-num ds-gap-num ds-accent">{d.public}%</span>
                  <div className="ds-gap-bar-track">
                    <div
                      className="ds-gap-bar-fill ds-bar-public"
                      style={{ ["--h" as string]: `${d.public}%` }}
                    />
                  </div>
                  <span className="ds-gap-label">公众</span>
                </div>
              </div>
              <p className="ds-gap-diff">
                差距 <span className="ds-accent">{d.gap}</span> 个百分点
              </p>
            </div>
          ))}
        </div>
        <p className="ds-gap-conclusion ds-stamp-in" style={{ ["--i" as string]: "2" }}>
          专家看到机遇，公众看到威胁——<span className="ds-accent">整整 50 个百分点</span>
        </p>
      </div>
    );
  }

  /* ── step 3: Z世代暴跌 — SVG 下降趋势线 ── */
  if (step === 3) {
    return (
      <div className="ds-stage ds-gen-scene">
        <div className="ds-gen-header">
          <span className="ds-gen-kicker">Z世代 · 1997–2012</span>
          <div className="rule ds-rule" />
        </div>
        <h2 className="ds-gen-title ds-headline-in">兴奋率暴跌</h2>
        <div className="ds-gen-chart">
          <svg viewBox="0 0 600 280" className="ds-gen-svg">
            <line x1="40" y1="50" x2="560" y2="50" stroke="var(--rule)" strokeWidth="0.5" strokeDasharray="3 3" />
            <line x1="40" y1="140" x2="560" y2="140" stroke="var(--rule)" strokeWidth="0.5" strokeDasharray="3 3" />
            <line x1="40" y1="230" x2="560" y2="230" stroke="var(--rule)" strokeWidth="0.5" strokeDasharray="3 3" />
            <line x1="40" y1="260" x2="560" y2="260" stroke="var(--text-mute)" strokeWidth="1.5" />
            <path
              d="M 120 80 L 480 220"
              stroke="var(--accent)"
              strokeWidth="4"
              fill="none"
              className="ds-path-draw"
            />
            <circle cx="120" cy="80" r="8" fill="var(--accent)" className="ds-dot-pop" style={{ ["--i" as string]: "0" }} />
            <circle cx="120" cy="80" r="14" fill="none" stroke="var(--accent)" strokeWidth="1.5" opacity="0.4" className="ds-dot-ring" />
            <circle cx="480" cy="220" r="8" fill="var(--accent)" className="ds-dot-pop" style={{ ["--i" as string]: "1" }} />
            <circle cx="480" cy="220" r="14" fill="none" stroke="var(--accent)" strokeWidth="1.5" opacity="0.4" className="ds-dot-ring" />
          </svg>
          <div className="ds-gen-labels">
            <div className="ds-gen-label ds-gen-label--start ds-stamp-in" style={{ ["--i" as string]: "2" }}>
              <span className="hero-num ds-gen-num">36%</span>
              <span className="ds-gen-year">2025</span>
            </div>
            <div className="ds-gen-label ds-gen-label--end ds-stamp-in" style={{ ["--i" as string]: "3" }}>
              <span className="hero-num ds-gen-num ds-accent">22%</span>
              <span className="ds-gen-year">2026</span>
            </div>
          </div>
        </div>
        <p className="ds-gen-conclusion ds-stamp-in" style={{ ["--i" as string]: "4" }}>
          一年跌了 <span className="ds-accent">14</span> 个百分点
        </p>
      </div>
    );
  }

  /* ── step 4: 中国三高并存 — 2×2 网格 ── */
  if (step === 4) {
    return (
      <div className="ds-stage ds-cn-scene">
        <div className="ds-cn-header">
          <span className="ds-cn-kicker">中国 · 三高并存</span>
          <span className="ds-cn-source">Stanford HAI + 澎湃齐Lab</span>
        </div>
        <div className="rule rule-grow in ds-cn-rule" />
        <div className="ds-cn-grid">
          {CHINA_CARDS.map((d, i) => (
            <div
              key={i}
              className={`ds-cn-card ds-card-rise ds-cn-card--${d.color}`}
              style={{ ["--i" as string]: String(i) }}
            >
              <span className="ds-cn-tag">{d.tag}</span>
              <span className="hero-num ds-cn-num">
                {d.num}<span className="ds-cn-suffix">{d.suffix}</span>
              </span>
              <p className="ds-cn-desc">{d.desc}</p>
            </div>
          ))}
        </div>
        <p className="ds-cn-conclusion ds-stamp-in" style={{ ["--i" as string]: "4" }}>
          使用率全球最高，乐观率全球最高，<span className="ds-accent">焦虑率也全球最高</span>
        </p>
      </div>
    );
  }

  /* ── step 5: 熟练麻木 — letter-stagger + MaskReveal ── */
  const heroChars = "熟练麻木".split("");
  return (
    <div className="ds-stage ds-numb-scene">
      <div className="ds-numb-watermark">麻木</div>
      <div className="ds-numb-layout">
        <span className="ds-numb-kicker">研究者称之为</span>
        <h1 className="ds-numb-hero letter-stagger">
          {heroChars.map((ch, i) => (
            <span key={i} className="letter" style={{ ["--i" as string]: String(i) }}>
              {ch}
            </span>
          ))}
        </h1>
        <MaskReveal show delay={600} duration={700}>
          <p className="ds-numb-sub ds-accent">越熟悉，越无力</p>
        </MaskReveal>
        <div className="ds-numb-divider" />
        <p className="ds-numb-transition">
          这背后有真实的、值得被理解的恐惧结构
        </p>
        <svg viewBox="0 0 60 40" className="ds-numb-arrow">
          <path d="M 30 5 L 30 30 M 20 22 L 30 32 L 40 22" stroke="var(--accent)" strokeWidth="2.5" fill="none" strokeLinecap="round" strokeLinejoin="round" className="ds-draw-arrow" />
        </svg>
        <p className="ds-numb-teaser v2-shimmer in">→ 一层一层往下挖</p>
      </div>
    </div>
  );
}
