import type { ChapterStepProps } from "../../registry/types";
import "./Coldopen.css";

/**
 * Chapter 1 · coldopen — 钩子：认知投降
 * CSS prefix: .co-   ·   3 steps (0–2)   ·   theme: indigo-porcelain
 *
 * step 0 — AI 答案卡片 + 复制动作 + 被问"理由是什么"
 * step 1 — "认知投降" 术语揭示 + 定义逐行展开
 * step 2 — 方向盘 SVG 比喻：交出去了但以为在开
 */
export default function Coldopen({ step }: ChapterStepProps) {
  /* ── step 0: AI 答案卡片 — 复制→提交→被问理由 ── */
  if (step === 0) {
    return (
      <div className="co-stage co-answer-scene">
        <div className="co-answer-layout">
          {/* 左侧：AI 生成的答案卡片 */}
          <div className="co-answer-card in">
            <div className="co-card-label">AI 生成 · 商业判断</div>
            <div className="co-card-body">
              <div className="co-card-line co-line-selected">
                建议采用方案 B，理由如下：市场增长率预计将达 15%，
                竞争对手在渠道下沉方面存在明显短板，我们的供应链
                弹性足以支撑激进定价策略。
              </div>
              <div className="co-card-line co-line-faded">
                综合考量风险收益比，方案 B 在未来 18 个月内
                将带来最优 ROI。
              </div>
            </div>
            <div className="co-card-footer">
              <span className="co-copy-tag">⌘C  已复制</span>
            </div>
          </div>
          {/* 右侧：追问面板 */}
          <div className="co-challenge-panel">
            <div className="co-challenge-label">同事的追问</div>
            <p className="co-challenge-q in">这份判断的理由是什么？</p>
            <div className="co-challenge-answer in">
              <span className="co-challenge-arrow">→</span>
              <span className="co-challenge-reply">它是这么写的。</span>
            </div>
            <div className="co-challenge-meta">
              <span>效率提高了</span>
              <span className="co-meta-dot" />
              <span>但判断不在你这里</span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  /* ── step 1: "认知投降" 术语揭示 ── */
  if (step === 1) {
    return (
      <div className="co-stage co-term-scene">
        <div className="co-term-layout">
          <div className="co-term-eyebrow">沃顿商学院 · 2026</div>
          <h1 className="co-term-title in">
            认知投降
          </h1>
          <div className="co-term-en in">Cognitive Surrender</div>
          <div className="co-term-defs">
            <div className="co-def-row in" style={{ ["--i" as string]: "0" }}>
              <span className="co-def-num">01</span>
              <span className="co-def-text">AI 的输出悄悄变成了你的输出</span>
            </div>
            <div className="co-def-row in" style={{ ["--i" as string]: "1" }}>
              <span className="co-def-num">02</span>
              <span className="co-def-text">你觉得没什么需要检查</span>
            </div>
            <div className="co-def-row in" style={{ ["--i" as string]: "2" }}>
              <span className="co-def-num">03</span>
              <span className="co-def-text">也没什么需要补充</span>
            </div>
          </div>
          <div className="co-term-note">
            不是"用 AI"，也不是"让 AI 帮忙"
          </div>
        </div>
      </div>
    );
  }

  /* ── step 2: 方向盘 SVG 比喻 ── */
  return (
    <div className="co-stage co-wheel-scene">
      <div className="co-wheel-layout">
        <svg className="co-wheel-svg in" viewBox="0 0 400 400" fill="none">
          {/* 外环 */}
          <circle cx="200" cy="200" r="150" stroke="var(--text)" strokeWidth="3" />
          <circle cx="200" cy="200" r="140" stroke="var(--rule)" strokeWidth="1" />
          {/* 辐条 */}
          <line x1="200" y1="60" x2="200" y2="200" stroke="var(--text)" strokeWidth="2.5" />
          <line x1="200" y1="200" x2="340" y2="200" stroke="var(--text)" strokeWidth="2.5" />
          <line x1="200" y1="200" x2="200" y2="340" stroke="var(--text)" strokeWidth="2.5" />
          <line x1="60" y1="200" x2="200" y2="200" stroke="var(--text)" strokeWidth="2.5" />
          {/* 中心 */}
          <circle cx="200" cy="200" r="28" fill="var(--surface-2)" stroke="var(--text)" strokeWidth="2.5" />
          <circle cx="200" cy="200" r="8" fill="var(--accent)" />
          {/* 手 — 左侧松开 */}
          <g className="co-hand-left">
            <path d="M 70 200 Q 55 190 50 200 Q 45 210 55 218 Q 65 222 75 215"
              stroke="var(--text-mute)" strokeWidth="2" fill="none" strokeLinecap="round" />
          </g>
          {/* 手 — 右侧松开 */}
          <g className="co-hand-right">
            <path d="M 330 200 Q 345 190 350 200 Q 355 210 345 218 Q 335 222 325 215"
              stroke="var(--text-mute)" strokeWidth="2" fill="none" strokeLinecap="round" />
          </g>
          {/* 偏移虚线 — 表示方向失控 */}
          <path d="M 200 350 Q 240 380 280 360" stroke="var(--accent)" strokeWidth="1.5"
            strokeDasharray="4 6" opacity="0.5" />
        </svg>
        <div className="co-wheel-text in">
          <p className="co-wheel-hero">你把方向盘交出去了</p>
          <p className="co-wheel-sub">但还以为自己在开车</p>
        </div>
      </div>
    </div>
  );
}
