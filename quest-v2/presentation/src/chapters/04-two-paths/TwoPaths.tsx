import type { ChapterStepProps } from "../../registry/types";
import "./TwoPaths.css";

/**
 * Chapter 4 · two-paths — 同一个 AI，两种结果
 * CSS prefix: .tp-   ·   5 steps (0–4)   ·   theme: indigo-porcelain
 */
export default function TwoPaths({ step }: ChapterStepProps) {
  /* ── step 0: 两个实验分水岭 ── */
  if (step === 0) {
    return (
      <div className="tp-stage tp-intro-scene">
        <div className="tp-intro-layout">
          <div className="tp-intro-eyebrow">Mollick · 两个教育实验</div>
          <h2 className="tp-intro-title in">
            同样的 AI<br />
            <span className="tp-intro-emph">分水岭</span>
          </h2>
          <div className="tp-intro-paths in">
            <div className="tp-path tp-path-left">
              <div className="tp-path-flag">🇹🇷 土耳其</div>
              <div className="tp-path-desc">AI 直接给答案</div>
            </div>
            <div className="tp-path tp-path-right">
              <div className="tp-path-flag">🇹🇼 台北</div>
              <div className="tp-path-desc">AI 当导师</div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  /* ── step 1: 土耳其实验 — 作业好考试差 ── */
  if (step === 1) {
    return (
      <div className="tp-stage tp-turkey-scene">
        <div className="tp-turkey-layout">
          <div className="tp-exp-header">
            <span className="tp-exp-flag">土耳其</span>
            <span className="tp-exp-meta">~1000 名高中生 · ChatGPT 数学</span>
          </div>
          <div className="tp-exp-charts in">
            <div className="tp-chart-block">
              <div className="tp-chart-title">做作业时（有 AI）</div>
              <div className="tp-chart-bar-wrap">
                <div className="tp-bar tp-bar-good">
                  <span className="tp-bar-label">更快 · 更好</span>
                </div>
              </div>
              <div className="tp-chart-verdict tp-verdict-good">觉得自己学到了更多</div>
            </div>
            <div className="tp-chart-block tp-chart-block-warn">
              <div className="tp-chart-title">考试时（无 AI）</div>
              <div className="tp-chart-bar-wrap">
                <div className="tp-bar tp-bar-bad">
                  <span className="tp-bar-label">反而更差</span>
                </div>
              </div>
              <div className="tp-chart-verdict tp-verdict-bad">不如没用 ChatGPT 的同学</div>
            </div>
          </div>
          <div className="tp-turkey-conclusion in">
            他们不是没完成任务。<br />
            <span className="tp-conclusion-emph">他们是绕过了学习。</span>
          </div>
        </div>
      </div>
    );
  }

  /* ── step 2: 台北实验 — AI 当导师 ── */
  if (step === 2) {
    return (
      <div className="tp-stage tp-taipei-scene">
        <div className="tp-taipei-layout">
          <div className="tp-exp-header">
            <span className="tp-exp-flag">台北</span>
            <span className="tp-exp-meta">~1000 名高中生 · AI 导师模式</span>
          </div>
          <div className="tp-taipei-method in">
            <div className="tp-method-label">AI 不是直接给答案，而是</div>
            <div className="tp-method-steps">
              <div className="tp-method-step">根据水平安排下一道题</div>
              <div className="tp-method-arrow">→</div>
              <div className="tp-method-step">保持"有点难但够得着"</div>
            </div>
          </div>
          <div className="tp-taipei-result in">
            <div className="tp-result-time">五个月后 · 无 AI 考试</div>
            <div className="tp-result-bar-wrap">
              <div className="tp-bar tp-bar-good tp-bar-grow">
                <span className="tp-bar-label">表现更好</span>
              </div>
            </div>
            <div className="tp-result-verdict tp-verdict-good">比没用 AI 的同学更强</div>
          </div>
          <div className="tp-taipei-conclusion in">
            同样是 AI，<span className="tp-conclusion-emph">结果完全相反</span>。
          </div>
        </div>
      </div>
    );
  }

  /* ── step 3: 对比 — 替你完成 vs 推动你完成 ── */
  if (step === 3) {
    return (
      <div className="tp-stage tp-compare-scene">
        <div className="tp-compare-layout">
          <div className="tp-compare-pair">
            <div className="tp-cmp-left in">
              <div className="tp-cmp-tag">土耳其模式</div>
              <div className="tp-cmp-big">替你完成</div>
              <div className="tp-cmp-sub">拿走摩擦</div>
              <div className="tp-cmp-result tp-cmp-bad">→ 绕过学习</div>
            </div>
            <div className="tp-cmp-divider" />
            <div className="tp-cmp-right in">
              <div className="tp-cmp-tag tp-cmp-tag-good">台北模式</div>
              <div className="tp-cmp-big">推动你完成</div>
              <div className="tp-cmp-sub">设计摩擦</div>
              <div className="tp-cmp-result tp-cmp-good">→ 真正学会</div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  /* ── step 4: arXiv 2026 — 答案机器 vs 训练器 ── */
  return (
    <div className="tp-stage tp-arxiv-scene">
      <div className="tp-arxiv-layout">
        <div className="tp-arxiv-header">
          <span className="tp-arxiv-tag">arXiv · 2026</span>
          <span className="tp-arxiv-meta">3 组 RCT · 1,222 名参与者</span>
        </div>
        <div className="tp-arxiv-finding in">
          <div className="tp-finding-line">短暂 AI 辅助 → 即时表现提升</div>
          <div className="tp-finding-arrow">↓</div>
          <div className="tp-finding-line tp-finding-warn">撤掉 AI → 独立表现更差 · 更容易放弃</div>
        </div>
        <div className="tp-arxiv-key in">
          <div className="tp-key-label">关键发现</div>
          <div className="tp-key-pair">
            <div className="tp-key-item tp-key-risk">
              <div className="tp-key-title">直接要完整答案</div>
              <div className="tp-key-verdict">风险高</div>
            </div>
            <div className="tp-key-item tp-key-safe">
              <div className="tp-key-title">获取提示 / 澄清 / 解释</div>
              <div className="tp-key-verdict">风险低</div>
            </div>
          </div>
        </div>
        <div className="tp-arxiv-conclusion in">
          AI 可以是<span className="tp-ans-machine">答案机器</span>，
          也可以是<span className="tp-trainer">训练器</span>。
        </div>
      </div>
    </div>
  );
}
