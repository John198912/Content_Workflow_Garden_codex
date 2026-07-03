import type { ChapterStepProps } from "../../registry/types";
import "./Coldopen.css";

/**
 * Chapter 1 · coldopen — 钩子：认知投降
 * CSS prefix: .qco-   ·   3 steps   ·   theme: newsroom-v2
 *
 * 设计理念：报纸头版 → 词条定义 → 社论配图
 * 充分利用 newsroom-v2 的纸纹肌理、cascade 级联、v2-shimmer
 */
export default function Coldopen({ step }: ChapterStepProps) {
  /* ── step 0: 头版 — AI 文档 + 追问 双栏排版 ── */
  if (step === 0) {
    return (
      <div className="qco-stage qco-front-scene">
        <div className="ambient-orbs" />
        <div className="qco-front-layout">
          {/* 左栏：模拟 AI 输出的报告 */}
          <article className="qco-article v2-shimmer in v2-glow-breathe in qco-card-entrance">
            <header className="qco-article-header">
              <span className="qco-badge">AI 输出</span>
              <h3 className="qco-article-title">商业判断报告</h3>
            </header>
            <div className="qco-article-body">
              <p className="qco-lead">
                <span className="qco-dropcap">建</span>议采用方案 B：市场增长率预计达 15%，竞争对手渠道下沉存在短板，供应链弹性足以支撑激进定价策略。
              </p>
              <p className="qco-faded">
                综合考量风险收益比，方案 B 在未来 18 个月内将带来最优 ROI。
              </p>
            </div>
            <footer className="qco-article-footer">
              <span className="qco-action qco-footer-float">⌘C 已复制 → 修改 → 提交</span>
            </footer>
          </article>
          {/* 右栏：追问 */}
          <aside className="qco-sidebar cascade in v2-slide-in in">
            <div className="qco-sidebar-kicker">同事追问</div>
            <blockquote className="qco-pullquote qco-pullquote-reveal">
              "这份判断的<br/>理由是什么？"
            </blockquote>
            <div className="qco-reply">
              <span className="qco-reply-arrow">→</span>
              <span className="qco-reply-text">"它是这么写的。"</span>
            </div>
            <div className="qco-sidebar-note v2-breathe in">
              效率提高了<br/>但判断不在你这里
            </div>
          </aside>
        </div>
      </div>
    );
  }

  /* ── step 1: 词条式定义 — 大标题 + 编号定义行 ── */
  if (step === 1) {
    return (
      <div className="qco-stage qco-term-scene">
        <div className="qco-term-layout">
          <div className="qco-term-kicker cascade in">沃顿商学院 · 研究命名</div>
          <h1 className="qco-headline in v2-trace-outline in">认知投降</h1>
          <div className="qco-term-en in v2-shimmer in"><em>Cognitive Surrender</em></div>
          <div className="qco-rule rule-grow in" />
          <ol className="qco-defs cascade in v2-stagger in">
            <li className="qco-def v2-stagger-item" style={{ ["--i" as string]: "0" }}><span className="qco-def-marker">Ⅰ</span>AI 的输出悄悄变成了你的输出</li>
            <li className="qco-def v2-stagger-item" style={{ ["--i" as string]: "1" }}><span className="qco-def-marker">Ⅱ</span>你觉得没什么需要检查</li>
            <li className="qco-def v2-stagger-item" style={{ ["--i" as string]: "2" }}><span className="qco-def-marker">Ⅲ</span>也没什么需要补充</li>
          </ol>
          <div className="qco-term-note in v2-breathe in">
            不是"用 AI"，也不是"让 AI 帮忙"
          </div>
        </div>
      </div>
    );
  }

  /* ── step 2: 方向盘 SVG + 社论大字 ── */
  return (
    <div className="qco-stage qco-wheel-scene v2-particles in">
      <div className="qco-wheel-mesh-wrap v2-mesh in">
      <div className="qco-wheel-layout">
        <div className="qco-wheel-figure in v2-trace in">
          <svg className="qco-wheel-svg" viewBox="0 0 320 320" fill="none">
            {/* 外圈 */}
            <circle cx="160" cy="160" r="120" stroke="var(--text)" strokeWidth="2.5" className="qco-wheel-outer in" />
            <circle cx="160" cy="160" r="110" stroke="var(--rule)" strokeWidth="0.6" />
            {/* 四辐条 */}
            <line x1="160" y1="48" x2="160" y2="160" stroke="var(--text)" strokeWidth="2" />
            <line x1="160" y1="160" x2="272" y2="160" stroke="var(--text)" strokeWidth="2" />
            <line x1="160" y1="160" x2="160" y2="272" stroke="var(--text)" strokeWidth="2" />
            <line x1="48" y1="160" x2="160" y2="160" stroke="var(--text)" strokeWidth="2" />
            {/* 中心轮毂 */}
            <circle cx="160" cy="160" r="22" fill="var(--surface-2)" stroke="var(--text)" strokeWidth="2" />
            <circle cx="160" cy="160" r="5" fill="var(--accent)" className="qco-wheel-center-dot" />
            {/* 双手松开 */}
            <g className="qco-hand qco-hand-left">
              <path d="M 48 160 Q 34 150 30 160 Q 26 170 34 176 Q 42 180 52 174"
                stroke="var(--text-mute)" strokeWidth="1.8" fill="none" strokeLinecap="round" />
            </g>
            <g className="qco-hand qco-hand-right">
              <path d="M 272 160 Q 286 150 290 160 Q 294 170 286 176 Q 278 180 268 174"
                stroke="var(--text-mute)" strokeWidth="1.8" fill="none" strokeLinecap="round" />
            </g>
            {/* 偏移路径虚线 */}
            <path d="M 160 282 Q 190 305 220 292" stroke="var(--accent)" strokeWidth="1.2"
              strokeDasharray="3 5" className="qco-wheel-dashed-path" />
          </svg>
        </div>
        <div className="qco-wheel-caption in">
          <p className="qco-caption-main v2-gradient-text in">你把方向盘交出去了</p>
          <p className="qco-caption-sub">但还以为自己在开车</p>
        </div>
      </div>
      </div>
    </div>
  );
}
