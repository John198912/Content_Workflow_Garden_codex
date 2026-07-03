import type { CSSProperties } from "react";
import type { ChapterStepProps } from "../../registry/types";
import { MaskReveal } from "../../components/MaskReveal";
import "./Coldopen.css";

/**
 * Chapter 1 · coldopen — 用AI反AI的一天
 * CSS prefix: .cd-   ·   4 steps (0–3)   ·   theme: newsroom-v2
 *
 * 动画差异化策略：
 *   step 0 — 竖向 clip 擦除 + .window-frame 拟物通知栏 + .status-dot 脉冲
 *   step 1 — .letter-stagger 逐字排版 + SVG 路径自绘 + MaskReveal 横向擦除
 *   step 2 — .v2-counter 数字计数 + 点阵网格填充 + .rule-grow 标尺生长
 *   step 3 — scale-in 戳印弹出 + .v2-spotlight 聚光灯 + 竖向背离柱 + MaskReveal
 */

const POLL_STATS = [
  { num: 49, suffix: "%", desc: "正在使用 AI 聊天机器人", color: "ink" },
  { num: 63, suffix: "%", desc: "认为 AI 进步太快", color: "accent" },
  { num: 40, suffix: "%", desc: "预期影响是负面的", color: "accent" },
  { num: 16, suffix: "%", desc: "觉得影响是正面的", color: "mute" },
] as const;

const DAY_SCENES = [
  { time: "09:00", app: "ChatGPT", text: "用 ChatGPT 写完周报", accent: false },
  { time: "12:30", app: "微信", text: "刷到「AI取代80%知识工作」\n焦虑5分钟，转发", accent: true },
  { time: "15:00", app: "钉钉", text: "老板群通知：\n下周全员AI培训", accent: false },
  { time: "22:00", app: "短视频", text: "用AI生成待办清单\n刷到「AI毁灭创造力」并点了赞", accent: true },
] as const;

export default function Coldopen({ step }: ChapterStepProps) {
  /* ── step 0: 拟物通知栏 + 竖向擦除 ── */
  if (step === 0) {
    return (
      <div className="cd-stage cd-day-scene">
        <div className="cd-watermark">结构性矛盾</div>
        <div className="cd-day-header">
          <span className="cd-day-label">2026 · 你的一天</span>
          <div className="rule cd-rule" />
        </div>
        <div className="window-frame in cd-notify-frame">
          <div className="wf-bar">
            <span className="wf-dots" />
            <span className="wf-title">通知 · 2026.06.17</span>
          </div>
          <div className="wf-body cd-notify-body">
            {DAY_SCENES.map((item, i) => (
              <div
                key={i}
                className="cd-notify-card cd-wipe-down"
                style={{ ["--i" as string]: String(i) }}
              >
                <div className="cd-notify-meta">
                  <span className="cd-notify-app">{item.app}</span>
                  <span className="cd-notify-time">{item.time}</span>
                  {item.accent && <span className="status-dot cd-notify-dot" />}
                </div>
                <p className={`cd-notify-text ${item.accent ? "cd-accent" : ""}`}>
                  {item.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  /* ── step 1: 逐字排版 + 路径自绘 ── */
  if (step === 1) {
    const heroChars = "这是你一个人的分裂".split("");
    return (
      <div className="cd-stage cd-split-scene">
        <div className="cd-split-layout">
          <div className="cd-split-cycle">
            <div className="v2-stagger-h in cd-cycle-row">
              {[
                { t: "用 AI", c: "ink" },
                { t: "反 AI", c: "accent" },
                { t: "再用 AI", c: "ink" },
                { t: "再反 AI", c: "accent" },
              ].map((tag, i) => (
                <span
                  key={i}
                  className={`v2-stagger-item cd-cycle-tag cd-${tag.c}`}
                  style={{ ["--i" as string]: String(i) }}
                >
                  {tag.t}
                  {i < 3 && <span className="cd-cycle-arrow"> → </span>}
                </span>
              ))}
            </div>
            <svg viewBox="0 0 120 60" className="cd-loop-svg cd-path-draw">
              <path
                d="M 10 30 Q 60 -10 110 30"
                stroke="var(--accent)"
                strokeWidth="2"
                fill="none"
                strokeDasharray="4 4"
              />
              <path
                d="M 110 30 Q 60 70 10 30"
                stroke="var(--text-mute)"
                strokeWidth="2"
                fill="none"
                strokeDasharray="4 4"
              />
              <circle cx="10" cy="30" r="4" fill="var(--accent)" />
              <circle cx="110" cy="30" r="4" fill="var(--text-mute)" />
            </svg>
          </div>
          <div className="cd-split-hero">
            <h1 className="cd-hero-title letter-stagger">
              {heroChars.map((ch, i) => (
                <span key={i} className="letter" style={{ ["--i" as string]: String(i) }}>
                  {ch}
                </span>
              ))}
            </h1>
            <MaskReveal show delay={600} duration={700}>
              <p className="cd-hero-sub">不是两个人的分裂</p>
            </MaskReveal>
            <p className="cd-whisper">你不是虚伪</p>
          </div>
        </div>
      </div>
    );
  }

  /* ── step 2: 竖向新闻条 + 水平生长条 ── */
  if (step === 2) {
    return (
      <div className="cd-stage cd-poll-scene">
        <div className="cd-poll-masthead">
          <div className="cd-poll-masthead-left">
            <span className="cd-poll-kicker">迄今最有冲击力</span>
            <span className="cd-poll-source">Pew Research Center · 美国最权威民调机构之一</span>
          </div>
          <span className="hero-num cd-poll-sample">n=5,119</span>
        </div>
        <div className="rule rule-grow in cd-poll-rule" />
        <div className="cd-poll-headline cd-headline-in">美国人怎么看 AI</div>
        <p className="cd-poll-context cd-ctx-banner">
          通常技术用得越多越信任——AI 打破了这个规律
        </p>
        <div className="cd-poll-rows">
          {POLL_STATS.map((d, i) => (
            <div
              key={i}
              className="cd-poll-row cd-row-slide"
              style={{ ["--i" as string]: String(i) }}
            >
              <span
                className="v2-counter in hero-num cd-poll-num"
                aria-label={`${d.num}${d.suffix}`}
                style={{
                  "--counter-from": "0",
                  "--counter-to": d.num,
                  "--counter-suffix": d.suffix,
                  "--counter-dur": "1600ms",
                } as CSSProperties}
              >
                <span className="cd-num-fallback">{d.num}{d.suffix}</span>
              </span>
              <div className="cd-poll-bar-track">
                <div
                  className={`cd-poll-bar-fill cd-bar-${d.color}`}
                  style={{ ["--w" as string]: `${d.num}%` }}
                />
              </div>
              <p className={`cd-poll-desc cd-${d.color}`}>{d.desc}</p>
            </div>
          ))}
        </div>
        <p className="cd-poll-caption">数据冷冰冰地摆在那里</p>
      </div>
    );
  }

  /* ── step 3: 戳印弹出 + 聚光灯 + 剪刀差 ── */
  return (
    <div className="cd-stage cd-contrast-scene">
      <div className="v2-spotlight in cd-spotlight-layer" />
      <div className="cd-contrast-content">
        <div className="cd-contrast-masthead">
          <span className="cd-contrast-kicker">最让人不安的数字</span>
          <div className="rule cd-rule" />
        </div>
        <div className="cd-contrast-body">
          <div className="cd-contrast-context cd-stamp-in" style={{ ["--i" as string]: "0" }}>
            <p className="cd-contrast-context-text">
              18 到 29 岁的年轻人——AI 使用率最高的群体，
              同时也是最悲观的群体。
            </p>
          </div>
          <div className="cd-divergence">
            <div className="cd-diverge-col cd-stamp-in" style={{ ["--i" as string]: "1" }}>
              <span className="hero-num cd-diverge-num cd-ink">66%</span>
              <div className="cd-diverge-bar cd-bar-up" style={{ ["--h" as string]: "66%" }} />
              <p className="cd-diverge-label">AI 使用率<br />最高的群体</p>
            </div>
            <div className="cd-diverge-center cd-stamp-in" style={{ ["--i" as string]: "2" }}>
              <span className="cd-diverge-vs">同时</span>
            </div>
            <div className="cd-diverge-col cd-stamp-in" style={{ ["--i" as string]: "3" }}>
              <span className="hero-num cd-diverge-num cd-accent">48%</span>
              <div className="cd-diverge-bar cd-bar-down" style={{ ["--h" as string]: "48%" }} />
              <p className="cd-diverge-label cd-accent">预期负面影响<br />也是最高</p>
            </div>
          </div>
          <div className="cd-contrast-negation cd-stamp-in" style={{ ["--i" as string]: "4" }}>
            <span className="cd-negation-text">无知导致恐惧</span>
            <span className="cd-negation-mark">✗</span>
          </div>
          <div className="cd-contrast-conclusion">
            <MaskReveal show delay={800} duration={700}>
              <p className="cd-conclusion-main">
                用最多的人，<span className="cd-accent">恰恰</span>是最害怕的人
              </p>
            </MaskReveal>
            <p className="cd-conclusion-sub">越了解，越恐惧</p>
          </div>
          <p className="cd-teaser">→ 熟练麻木</p>
        </div>
      </div>
    </div>
  );
}
