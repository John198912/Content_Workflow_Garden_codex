import type { ChapterStepProps } from "../../registry/types";
import "./OutsourceJudgment.css";

/**
 * Chapter 3 · outsource-judgment — 外包任务还是判断
 * CSS prefix: .oj-   ·   5 steps (0–4)   ·   theme: indigo-porcelain
 */
export default function OutsourceJudgment({ step }: ChapterStepProps) {
  /* ── step 0: 人类一直在外包认知 ── */
  if (step === 0) {
    return (
      <div className="oj-stage oj-tools-scene">
        <div className="oj-tools-layout">
          <h2 className="oj-tools-q in">少用 AI 才安全？</h2>
          <div className="oj-tools-ans in">
            <p>人类一直在外包认知。</p>
          </div>
          <div className="oj-tools-grid">
            <div className="oj-tool-card in" style={{ ["--i" as string]: "0" }}>
              <div className="oj-tool-icon">÷ ×</div>
              <div className="oj-tool-name">计算器</div>
              <div className="oj-tool-desc">帮我们算数</div>
            </div>
            <div className="oj-tool-card in" style={{ ["--i" as string]: "1" }}>
              <div className="oj-tool-icon">⊕</div>
              <div className="oj-tool-name">GPS</div>
              <div className="oj-tool-desc">帮我们导航</div>
            </div>
            <div className="oj-tool-card in" style={{ ["--i" as string]: "2" }}>
              <div className="oj-tool-icon">▤</div>
              <div className="oj-tool-name">笔记本</div>
              <div className="oj-tool-desc">帮我们记忆</div>
            </div>
            <div className="oj-tool-card in" style={{ ["--i" as string]: "3" }}>
              <div className="oj-tool-icon">⌕</div>
              <div className="oj-tool-name">搜索引擎</div>
              <div className="oj-tool-desc">帮我们找信息</div>
            </div>
          </div>
          <div className="oj-clark in">
            <span className="oj-clark-name">Andy Clark · 认知哲学家</span>
            <span className="oj-clark-quote">人类本来就是用工具扩展心智的生物</span>
          </div>
        </div>
      </div>
    );
  }

  /* ── step 1: 任务 vs 判断 ── */
  if (step === 1) {
    return (
      <div className="oj-stage oj-vs-scene">
        <div className="oj-vs-layout">
          <div className="oj-vs-eyebrow">关键区分</div>
          <div className="oj-vs-pair">
            <div className="oj-vs-left in">
              <div className="oj-vs-tag">认知卸载</div>
              <div className="oj-vs-calc">237 × 49</div>
              <div className="oj-vs-calc-result">= 11,613</div>
              <div className="oj-vs-check">
                <div className="oj-check-item">✓ 你知道要算什么</div>
                <div className="oj-check-item">✓ 你知道结果范围</div>
              </div>
              <div className="oj-vs-verdict oj-vs-ok">这是任务</div>
            </div>
            <div className="oj-vs-divider" />
            <div className="oj-vs-right in">
              <div className="oj-vs-tag oj-vs-tag-warn">认知投降</div>
              <div className="oj-vs-judgment">"这份商业判断没问题，<br />因为 AI 说得很顺"</div>
              <div className="oj-vs-check">
                <div className="oj-check-item oj-check-miss">✗ 没检查逻辑链</div>
                <div className="oj-check-item oj-check-miss">✗ 没有自己的预判</div>
              </div>
              <div className="oj-vs-verdict oj-vs-warn">这是判断</div>
            </div>
          </div>
          <div className="oj-vs-conclusion in">
            问题不是外包是不是错 — 而是<span className="oj-emph">你外包的是任务还是判断</span>
          </div>
        </div>
      </div>
    );
  }

  /* ── step 2: GPS 类比 — 只盯着箭头 ── */
  if (step === 2) {
    return (
      <div className="oj-stage oj-gps-scene">
        <div className="oj-gps-layout">
          <div className="oj-gps-map in">
            <svg viewBox="0 0 400 300" className="oj-gps-svg">
              {/* 道路网格 */}
              <line x1="0" y1="100" x2="400" y2="100" stroke="var(--rule)" strokeWidth="1" />
              <line x1="0" y1="200" x2="400" y2="200" stroke="var(--rule)" strokeWidth="1" />
              <line x1="120" y1="0" x2="120" y2="300" stroke="var(--rule)" strokeWidth="1" />
              <line x1="280" y1="0" x2="280" y2="300" stroke="var(--rule)" strokeWidth="1" />
              {/* 路线 */}
              <path d="M 60 250 L 60 200 L 120 200 L 120 100 L 280 100 L 280 50"
                stroke="var(--accent)" strokeWidth="3" fill="none" strokeLinecap="round" />
              {/* 当前位置箭头 */}
              <g className="oj-gps-arrow">
                <circle cx="60" cy="250" r="12" fill="var(--accent)" opacity="0.2" />
                <circle cx="60" cy="250" r="6" fill="var(--accent)" />
              </g>
              {/* 终点 */}
              <circle cx="280" cy="50" r="8" stroke="var(--text-mute)" strokeWidth="2" fill="none" />
              <text x="295" y="55" fill="var(--text-faint)" fontSize="12" fontFamily="var(--font-mono)">目的地</text>
            </svg>
          </div>
          <div className="oj-gps-text in">
            <p className="oj-gps-hero">每次走路只盯着箭头</p>
            <p className="oj-gps-sub">你会慢慢不再问自己：</p>
            <p className="oj-gps-q">我在哪里？<br />我朝哪个方向？</p>
          </div>
        </div>
      </div>
    );
  }

  /* ── step 3: GPS 告诉你怎么走，不能替你决定去哪 ── */
  if (step === 3) {
    return (
      <div className="oj-stage oj-boundary-scene">
        <div className="oj-boundary-layout">
          <div className="oj-boundary-pair">
            <div className="oj-can-do in">
              <div className="oj-can-label">GPS 可以</div>
              <div className="oj-can-text">告诉你<span className="oj-can-emph">往哪走</span></div>
            </div>
            <div className="oj-boundary-line" />
            <div className="oj-cannot-do in">
              <div className="oj-cannot-label">GPS 不能</div>
              <div className="oj-cannot-text">替你决定<span className="oj-cannot-emph">要去哪里</span></div>
            </div>
          </div>
          <div className="oj-ai-parallel in">
            <div className="oj-ai-label">AI 也是一样</div>
            <div className="oj-ai-can">可以帮改写 · 总结 · 推演 · 找反例</div>
            <div className="oj-ai-cannot">不能替你决定 <span className="oj-emph">值不值得做</span></div>
          </div>
        </div>
      </div>
    );
  }

  /* ── step 4: 代价是主体性 ── */
  return (
    <div className="oj-stage oj-cost-scene">
      <div className="oj-cost-layout">
        <div className="oj-cost-eyebrow">真正的代价</div>
        <h2 className="oj-cost-title in">
          一旦外包<br />
          <span className="oj-cost-emph">代价不是效率</span><br />
          而是主体性
        </h2>
        <div className="oj-cost-sub in">
          这些问题没法真正外包：<br />
          这件事值不值得做？这个观点值不值得说？<br />
          这个选择会把你变成什么样的人？
        </div>
      </div>
    </div>
  );
}
