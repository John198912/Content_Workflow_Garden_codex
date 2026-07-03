import type { ChapterStepProps } from "../../registry/types";
import "./TooSmooth.css";

/**
 * Chapter 2 · too-smooth — AI 没骗你，只是太像答案
 * CSS prefix: .ts-   ·   6 steps (0–5)   ·   theme: indigo-porcelain
 */
export default function TooSmooth({ step }: ChapterStepProps) {
  /* ── step 0: 反直觉结论 ── */
  if (step === 0) {
    return (
      <div className="ts-stage ts-statement-scene">
        <div className="ts-statement-layout">
          <div className="ts-statement-eyebrow">反直觉发现</div>
          <h2 className="ts-statement-title in">
            不是能力差的人<br />才会犯的错
          </h2>
          <div className="ts-statement-sub in">
            恰恰相反 — 越习惯把"流畅"当"可信"的人，越容易中招
          </div>
        </div>
      </div>
    );
  }

  /* ── step 1: BCG 实验数据 ── */
  if (step === 1) {
    return (
      <div className="ts-stage ts-bcg-scene">
        <div className="ts-bcg-layout">
          <div className="ts-bcg-header">
            <span className="ts-bcg-tag">联合研究</span>
            <span className="ts-bcg-institutions in">Harvard · Wharton · MIT · BCG</span>
          </div>
          <div className="ts-bcg-stats">
            <div className="ts-stat-block in" style={{ ["--i" as string]: "0" }}>
              <div className="ts-stat-num hero-num">758</div>
              <div className="ts-stat-label">名 BCG 顾问</div>
            </div>
            <div className="ts-stat-block in" style={{ ["--i" as string]: "1" }}>
              <div className="ts-stat-num hero-num">GPT-4</div>
              <div className="ts-stat-label">辅助工具</div>
            </div>
          </div>
          {/* 性能对比条形图 */}
          <div className="ts-bcg-chart in">
            <div className="ts-chart-row">
              <span className="ts-chart-label">完成任务数</span>
              <div className="ts-chart-bars">
                <div className="ts-bar ts-bar-ai">
                  <span className="ts-bar-val">+12.2%</span>
                </div>
                <div className="ts-bar ts-bar-human" />
              </div>
            </div>
            <div className="ts-chart-row">
              <span className="ts-chart-label">质量评分</span>
              <div className="ts-chart-bars">
                <div className="ts-bar ts-bar-ai">
                  <span className="ts-bar-val">+40%</span>
                </div>
                <div className="ts-bar ts-bar-human" />
              </div>
            </div>
            <div className="ts-chart-row">
              <span className="ts-chart-label">完成速度</span>
              <div className="ts-chart-bars">
                <div className="ts-bar ts-bar-ai">
                  <span className="ts-bar-val">+25.1%</span>
                </div>
                <div className="ts-bar ts-bar-human" />
              </div>
            </div>
          </div>
          <div className="ts-bcg-note">AI 组在大多数任务上表现亮眼</div>
        </div>
      </div>
    );
  }

  /* ── step 2: 陷阱任务 ── */
  if (step === 2) {
    return (
      <div className="ts-stage ts-trap-scene">
        <div className="ts-trap-layout">
          <div className="ts-trap-label">研究者设的陷阱</div>
          <div className="ts-trap-card in">
            <div className="ts-trap-card-header">
              <span className="ts-trap-title">咨询报告 · 市场进入策略</span>
              <span className="ts-trap-badge">AI 生成</span>
            </div>
            <div className="ts-trap-body">
              <p>建议客户优先进入东南亚市场。该地区数字经济增长率预计达 23%，监管环境友好，竞争格局尚未固化。我们建议采用轻资产模式快速验证...</p>
            </div>
            <div className="ts-trap-error in">
              <span className="ts-error-marker">⚠</span>
              <span className="ts-error-text">增长率数据虚构 · 监管评估有误 · 但看起来很专业</span>
            </div>
          </div>
          <div className="ts-trap-result in">
            <span className="ts-result-arrow">→</span>
            <span className="ts-result-text">用 AI 的顾问</span>
            <span className="ts-result-emph">反而更容易被带偏</span>
          </div>
        </div>
      </div>
    );
  }

  /* ── step 3: 流畅 ≠ 可信 ── */
  if (step === 3) {
    return (
      <div className="ts-stage ts-compare-scene">
        <div className="ts-compare-layout">
          <div className="ts-compare-pair">
            <div className="ts-compare-left in">
              <div className="ts-cl-label">普通人写的</div>
              <div className="ts-cl-text">
                这个嘛...我觉得可能...<br />不太确定，但大概...<br />你看看有没有道理...
              </div>
              <div className="ts-cl-verdict">→ 你会怀疑</div>
            </div>
            <div className="ts-compare-vs">vs</div>
            <div className="ts-compare-right in">
              <div className="ts-cr-label">AI 写的</div>
              <div className="ts-cr-text">
                综合分析表明，该方案在<br />多重维度上具备显著优势，<br />建议予以采纳。
              </div>
              <div className="ts-cr-verdict">→ 你反而放松</div>
            </div>
          </div>
          <div className="ts-compare-insight in">
            AI 不需要骗你。它只需要<span className="ts-insight-emph">像一个答案</span>。
          </div>
        </div>
      </div>
    );
  }

  /* ── step 4: 三系统理论 ── */
  if (step === 4) {
    return (
      <div className="ts-stage ts-theory-scene">
        <div className="ts-theory-layout">
          <div className="ts-theory-eyebrow">Shaw & Nave · 三系统理论</div>
          <div className="ts-theory-diagram in">
            <div className="ts-sys ts-sys-1">
              <div className="ts-sys-num">S1</div>
              <div className="ts-sys-name">直觉</div>
              <div className="ts-sys-desc">快速 · 自动</div>
            </div>
            <div className="ts-sys ts-sys-2">
              <div className="ts-sys-num">S2</div>
              <div className="ts-sys-name">慢思考</div>
              <div className="ts-sys-desc">审查 · 质疑</div>
              <div className="ts-sys-status">提前下班</div>
            </div>
            <div className="ts-sys ts-sys-3">
              <div className="ts-sys-num">S3</div>
              <div className="ts-sys-name">外部算法</div>
              <div className="ts-sys-desc">AI 输出</div>
              <div className="ts-sys-status ts-status-active">太流畅</div>
            </div>
            {/* 连接线 */}
            <svg className="ts-theory-lines" viewBox="0 0 800 120" fill="none">
              <line x1="160" y1="60" x2="320" y2="60" stroke="var(--rule)" strokeWidth="1.5" />
              <line x1="480" y1="60" x2="640" y2="60" stroke="var(--accent)" strokeWidth="2"
                strokeDasharray="6 4" />
              <text x="240" y="48" fill="var(--text-faint)" fontSize="13" fontFamily="var(--font-mono)">补充</text>
              <text x="540" y="48" fill="var(--accent)" fontSize="13" fontFamily="var(--font-mono)">压制</text>
            </svg>
          </div>
          <div className="ts-theory-conclusion in">
            <p>你没有被说服。</p>
            <p className="ts-conclusion-emph">你只是跳过了被说服的过程。</p>
          </div>
        </div>
      </div>
    );
  }

  /* ── step 5: MIT Media Lab EEG 研究 ── */
  return (
    <div className="ts-stage ts-mit-scene">
      <div className="ts-mit-layout">
        <div className="ts-mit-eyebrow">MIT Media Lab · EEG 写作研究</div>
        <div className="ts-mit-brains">
          {/* 三组对比 */}
          <div className="ts-brain-group ts-brain-strong in" style={{ ["--i" as string]: "0" }}>
            <svg viewBox="0 0 100 80" className="ts-brain-svg">
              <ellipse cx="50" cy="40" rx="35" ry="30" stroke="var(--text)" strokeWidth="1.5" fill="none" />
              <line x1="25" y1="25" x2="75" y2="55" stroke="var(--accent)" strokeWidth="1" />
              <line x1="30" y1="50" x2="70" y2="30" stroke="var(--accent)" strokeWidth="1" />
              <line x1="20" y1="40" x2="80" y2="40" stroke="var(--accent)" strokeWidth="1" />
              <line x1="50" y1="15" x2="50" y2="65" stroke="var(--accent)" strokeWidth="1" />
              <line x1="35" y1="20" x2="65" y2="60" stroke="var(--accent)" strokeWidth="0.8" />
              <line x1="65" y1="20" x2="35" y2="60" stroke="var(--accent)" strokeWidth="0.8" />
            </svg>
            <div className="ts-brain-label">纯大脑</div>
            <div className="ts-brain-bar"><div className="ts-bar-fill ts-fill-strong" /></div>
            <div className="ts-brain-val">连接最强</div>
          </div>
          <div className="ts-brain-group ts-brain-mid in" style={{ ["--i" as string]: "1" }}>
            <svg viewBox="0 0 100 80" className="ts-brain-svg">
              <ellipse cx="50" cy="40" rx="35" ry="30" stroke="var(--text-mute)" strokeWidth="1.5" fill="none" />
              <line x1="25" y1="25" x2="75" y2="55" stroke="var(--text-mute)" strokeWidth="0.8" />
              <line x1="30" y1="50" x2="70" y2="30" stroke="var(--text-mute)" strokeWidth="0.8" />
              <line x1="50" y1="15" x2="50" y2="65" stroke="var(--text-mute)" strokeWidth="0.8" />
            </svg>
            <div className="ts-brain-label">搜索引擎</div>
            <div className="ts-brain-bar"><div className="ts-bar-fill ts-fill-mid" /></div>
            <div className="ts-brain-val">连接中等</div>
          </div>
          <div className="ts-brain-group ts-brain-weak in" style={{ ["--i" as string]: "2" }}>
            <svg viewBox="0 0 100 80" className="ts-brain-svg">
              <ellipse cx="50" cy="40" rx="35" ry="30" stroke="var(--text-faint)" strokeWidth="1.5" fill="none" />
              <line x1="35" y1="30" x2="65" y2="50" stroke="var(--text-faint)" strokeWidth="0.6" />
              <line x1="50" y1="20" x2="50" y2="60" stroke="var(--text-faint)" strokeWidth="0.6" />
            </svg>
            <div className="ts-brain-label">ChatGPT</div>
            <div className="ts-brain-bar"><div className="ts-bar-fill ts-fill-weak" /></div>
            <div className="ts-brain-val ts-val-warn">连接最弱</div>
          </div>
        </div>
        <div className="ts-mit-note in">
          预印本 · 样本较小 — 不能粗暴说"AI 让人变笨"<br />
          但当工具替你完成组织、表达和判断，你可能并没有完整参与那件事
        </div>
        <div className="ts-mit-quote in">
          你交出去的不是一段文字。<br />
          是那段文字背后的犹豫、选择、消化和承担。
        </div>
      </div>
    </div>
  );
}
