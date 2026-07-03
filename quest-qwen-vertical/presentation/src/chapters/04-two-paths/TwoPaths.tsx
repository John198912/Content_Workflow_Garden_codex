import type { ChapterStepProps } from "../../registry/types";
import "./TwoPaths.css";

/**
 * Chapter 4 · two-paths — Mollick 两个教育实验
 * CSS prefix: .qtp-   ·   5 steps   ·   theme: newsroom-v2
 *
 * 设计理念：报纸对比特刊 → 实验数据 → 社论并排比较
 */
export default function TwoPaths({ step }: ChapterStepProps) {
  /* ── step 0: Intro — kicker + headline + 两条路径标签 ── */
  if (step === 0) {
    return (
      <div className="qtp-stage qtp-intro-scene">
        <div className="qtp-intro-layout">
          <div className="qtp-intro-kicker cascade in">Mollick · 两个教育实验</div>
          <h1 className="qtp-intro-headline in v2-gradient-text in">
            同样的 AI <span className="qtp-accent">分水岭</span>
          </h1>
          <div className="qtp-intro-rule rule-grow in v2-glow-breathe in" />
          <div className="qtp-intro-paths cascade in">
            <div className="qtp-path-tag v2-trace-outline in v2-glow-breathe in" style={{ ["--i" as string]: "0" }}>
              <span className="qtp-path-label">土耳其</span>
              <span className="qtp-path-desc">约 1000 名高中生 · ChatGPT 辅助数学</span>
            </div>
            <div className="qtp-path-tag v2-trace-outline in v2-glow-breathe in" style={{ ["--i" as string]: "1" }}>
              <span className="qtp-path-label">台北</span>
              <span className="qtp-path-desc">约 1000 名高中生 · AI 导师系统</span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  /* ── step 1: 土耳其实验 — scenario cards + verdict ── */
  if (step === 1) {
    return (
      <div className="qtp-stage qtp-turkey-scene">
        <div className="qtp-turkey-layout">
          <header className="qtp-exp-header cascade in">
            <span className="qtp-exp-flag">实验一 · 土耳其</span>
            <span className="qtp-exp-meta">约 1000 名高中生 · ChatGPT 辅助数学学习</span>
          </header>
          <div className="qtp-scenarios cascade in">
            {/* Scenario 1: 做作业时有 AI */}
            <div className="qtp-scenario-card qtp-scenario-good v2-slide-in in v2-glow-breathe in" style={{ ["--i" as string]: "0" }}>
              <div className="qtp-scenario-body">
                <div className="qtp-scenario-title">做作业时有 AI</div>
                <div className="qtp-data-bar-wrap v2-shimmer in qtp-bar-shimmer">
                  <div className="qtp-data-bar qtp-bar-good v2-bar in qtp-bar-glow" style={{ ["--v2-bar-target" as string]: "82%", ["--bar-delay" as string]: "300ms" }} />
                </div>
                <div className="qtp-scenario-verdict qtp-verdict-good qtp-verdict-slide">更快更好 · 觉得学到了更多</div>
              </div>
            </div>
            {/* Scenario 2: 考试时无 AI */}
            <div className="qtp-scenario-card qtp-scenario-bad v2-slide-in in v2-glow-breathe in" style={{ ["--i" as string]: "1" }}>
              <div className="qtp-scenario-body">
                <div className="qtp-scenario-title">考试时无 AI</div>
                <div className="qtp-data-bar-wrap v2-shimmer in qtp-bar-shimmer">
                  <div className="qtp-data-bar qtp-bar-bad v2-bar in qtp-bar-glow" style={{ ["--v2-bar-target" as string]: "38%", ["--bar-delay" as string]: "600ms" }} />
                </div>
                <div className="qtp-scenario-verdict qtp-verdict-bad qtp-verdict-slide">表现反而不如没用 ChatGPT 的同学</div>
              </div>
            </div>
          </div>
          <blockquote className="qtp-pullquote in v2-spotlight in v2-breathe in">
            他们不是没完成任务。<br/>他们是<span className="qtp-accent">绕过了学习</span>。
          </blockquote>
        </div>
      </div>
    );
  }

  /* ── step 2: 台北实验 — method flow + result ── */
  if (step === 2) {
    return (
      <div className="qtp-stage qtp-taipei-scene">
        <div className="qtp-taipei-layout">
          <header className="qtp-exp-header cascade in">
            <span className="qtp-exp-flag qtp-flag-blue">实验二 · 台北</span>
            <span className="qtp-exp-meta">约 1000 名高中生 · AI 导师系统 · 五个月</span>
          </header>
          <div className="qtp-method-flow cascade in v2-stagger">
            <div className="qtp-method-box v2-stagger-item" style={{ "--i": 0 } as React.CSSProperties}>
              <span className="qtp-method-text">根据水平安排下一道题</span>
            </div>
            <span className="qtp-method-arrow qtp-arrow-pulse in">→</span>
            <div className="qtp-method-box v2-stagger-item" style={{ "--i": 1 } as React.CSSProperties}>
              <span className="qtp-method-text">保持有点难但够得着</span>
            </div>
          </div>
          <div className="qtp-result-card v2-shimmer in v2-glow-border in v2-glow-breathe in">
            <div className="qtp-result-body">
              <div className="qtp-result-label">五个月后 · 无 AI 考试</div>
              <div className="qtp-data-bar-wrap v2-shimmer in">
                <div className="qtp-data-bar qtp-bar-blue v2-bar in" style={{ "--v2-bar-target": "78%", "--bar-delay": "400ms" } as React.CSSProperties} />
              </div>
              <div className="qtp-result-verdict qtp-result-pop v2-breathe in">表现反而更好</div>
            </div>
          </div>
          <div className="qtp-taipei-closing in v2-breathe in">
            同样是 AI，结果完全相反。
          </div>
        </div>
      </div>
    );
  }

  /* ── step 3: 并排比较 — 双栏社论 ── */
  if (step === 3) {
    return (
      <div className="qtp-stage qtp-compare-scene">
        <div className="qtp-compare-layout">
          <div className="qtp-compare-col qtp-col-left cascade in v2-glow-breathe in" style={{ ["--glow-color" as string]: "rgba(200,38,13,0.18)", ["--glow-blur" as string]: "14px" }}>
            <div className="qtp-col-header qtp-header-red v2-gradient-text in v2-ripple in">土耳其模式</div>
            <ul className="qtp-col-list v2-stagger">
              <li className="qtp-col-item qtp-item-red v2-stagger-item" style={{ "--i": 0 } as React.CSSProperties}>
                <span className="qtp-item-marker">—</span>替你完成
              </li>
              <li className="qtp-col-item qtp-item-red v2-stagger-item" style={{ "--i": 1 } as React.CSSProperties}>
                <span className="qtp-item-marker">—</span>拿走摩擦
              </li>
              <li className="qtp-col-item qtp-item-red v2-stagger-item" style={{ "--i": 2 } as React.CSSProperties}>
                <span className="qtp-item-marker">—</span>绕过学习
              </li>
            </ul>
          </div>
          <div className="qtp-compare-vs qtp-vs-pulse">vs</div>
          <div className="qtp-compare-col qtp-col-right cascade in v2-glow-breathe in" style={{ ["--glow-color" as string]: "rgba(31,58,95,0.18)", ["--glow-blur" as string]: "14px" }}>
            <div className="qtp-col-header qtp-header-blue v2-gradient-text in v2-ripple in">台北模式</div>
            <ul className="qtp-col-list v2-stagger">
              <li className="qtp-col-item qtp-item-blue v2-stagger-item" style={{ "--i": 0 } as React.CSSProperties}>
                <span className="qtp-item-marker">+</span>推动你完成
              </li>
              <li className="qtp-col-item qtp-item-blue v2-stagger-item" style={{ "--i": 1 } as React.CSSProperties}>
                <span className="qtp-item-marker">+</span>设计摩擦
              </li>
              <li className="qtp-col-item qtp-item-blue v2-stagger-item" style={{ "--i": 2 } as React.CSSProperties}>
                <span className="qtp-item-marker">+</span>真正学会
              </li>
            </ul>
          </div>
        </div>
      </div>
    );
  }

  /* ── step 4: arXiv 研究 — badge + findings + cards ── */
  return (
    <div className="qtp-stage qtp-arxiv-scene">
      <div className="qtp-arxiv-layout v2-mesh in">
        <header className="qtp-arxiv-header cascade in">
          <span className="qtp-arxiv-badge">arXiv · 预印本</span>
          <div className="v2-orbit in" style={{ ["--orbit-size" as string]: "22px", ["--orbit-dot" as string]: "4px", ["--orbit-dur" as string]: "2500ms" }} />
          <span className="qtp-arxiv-meta">2026 · 三组随机对照实验 · 1222 名参与者</span>
        </header>
        <div className="qtp-arxiv-finding in">
          <p className="qtp-finding-text">
            短暂 AI 辅助会提升即时表现，但撤掉 AI 后，
          </p>
          <p className="qtp-finding-warn">
            参与者的独立表现更差，也更容易放弃。
          </p>
        </div>
        <div className="qtp-arxiv-cards cascade in">
          <div className="qtp-arxiv-card qtp-card-risk v2-trace-outline in v2-glow-breathe in" style={{ ["--i" as string]: "0" }}>
            <div className="qtp-arxiv-card-label">风险组</div>
            <div className="qtp-arxiv-card-text">直接向 AI 要完整答案</div>
          </div>
          <div className="qtp-arxiv-card qtp-card-safe v2-trace-outline in v2-glow-breathe in" style={{ ["--i" as string]: "1" }}>
            <div className="qtp-arxiv-card-label">安全组</div>
            <div className="qtp-arxiv-card-text">用 AI 获取提示、澄清或解释</div>
          </div>
        </div>
        <div className="qtp-arxiv-conclusion in">
          AI 不是只有一种用法。<br/>
          它可以是<span className="qtp-accent v2-breathe in">答案机器</span>，也可以是<span className="qtp-blue v2-breathe in">训练器</span>。
        </div>
      </div>
    </div>
  );
}
