import type { ChapterStepProps } from "../../registry/types";
import "./AnthropicLab.css";

export default function AnthropicLab({ step }: ChapterStepProps) {
  if (step === 0) {
    return (
      <div className="al-stage al-scale-scene">
        <div className="ambient-orbs" />
        <div className="al-scale-grid">
          <div className="al-scale-left">
            <div className="label-mono al-scale-tag">DATASET · 2025.10 — 2026.04</div>
            <div className="al-scale-nums">
              <div className="al-stat"><span className="hero-num al-stat-num">40万</span><span className="al-stat-label">次会话</span></div>
              <div className="al-stat"><span className="hero-num al-stat-num">23.5万</span><span className="al-stat-label">用户</span></div>
              <div className="al-stat"><span className="hero-num al-stat-num">7</span><span className="al-stat-label">个月</span></div>
            </div>
          </div>
          <div className="window-frame is-mac in al-scale-right">
            <div className="wf-bar"><span className="wf-dots" /><span className="wf-title">classification-method.json</span></div>
            <div className="wf-body al-method-body">
              <div className="al-method-line"><span className="al-method-key">model</span><span className="al-method-val">Claude Sonnet 4.6</span></div>
              <div className="al-method-line"><span className="al-method-key">tags</span><span className="al-method-val">expertise · occupation · success · failure</span></div>
              <div className="al-method-line"><span className="al-method-key">approach</span><span className="al-method-val">systematic classification</span></div>
              <div className="al-method-line al-method-note"><span className="sr-prompt-al">{`>`}</span><span>each label has explicit criteria</span></div>
            </div>
          </div>
        </div>
      </div>
    );
  }
  if (step === 1) {
    return (
      <div className="al-stage al-lever-scene">
        <div className="ambient-orbs" />
        <div className="al-lever-head"><span className="label-mono">LAYER 1 — EXPERTISE LEVERAGE</span></div>
        <div className="al-lever-compare">
          <div className="al-lever-col al-lever-expert">
            <div className="al-lever-label">专家 EXPERT</div>
            <svg className="al-lever-svg" viewBox="0 0 300 200"><rect x="10" y="20" width="280" height="32" rx="4" className="al-bar-expert" /><text x="150" y="42" textAnchor="middle" className="al-bar-text">12 actions</text><rect x="10" y="70" width="280" height="32" rx="4" className="al-bar-expert" /><text x="150" y="92" textAnchor="middle" className="al-bar-text">3,200 words</text></svg>
          </div>
          <div className="al-lever-col al-lever-novice">
            <div className="al-lever-label">新手 NOVICE</div>
            <svg className="al-lever-svg" viewBox="0 0 300 200"><rect x="10" y="20" width="117" height="32" rx="4" className="al-bar-novice" /><text x="63" y="42" textAnchor="middle" className="al-bar-text-n">5 actions</text><rect x="10" y="70" width="56" height="32" rx="4" className="al-bar-novice" /><text x="38" y="92" textAnchor="middle" className="al-bar-text-n">600 words</text></svg>
          </div>
        </div>
        <div className="glow-card in al-lever-gap"><span className="al-gap-text">2—5x 差距</span><span className="al-gap-sub">每级 +13% (p&lt;0.001)</span></div>
      </div>
    );
  }
  if (step === 2) {
    return (
      <div className="al-stage al-occ-scene">
        <div className="ambient-orbs" />
        <div className="al-occ-head"><span className="label-mono">LAYER 2 — OCCUPATION MATTERS LESS</span></div>
        <div className="al-occ-table">
          <div className="al-occ-row al-occ-header"><span>职业</span><span>成功率</span><span>差距</span></div>
          <div className="al-occ-row"><span>软件工程师</span><span className="al-occ-pct">30%</span><span className="al-occ-diff">基线</span></div>
          <div className="al-occ-row al-occ-highlight"><span>律师</span><span className="al-occ-pct">~28%</span><span className="al-occ-diff">-2pp</span></div>
          <div className="al-occ-row al-occ-highlight"><span>产品经理</span><span className="al-occ-pct">~27%</span><span className="al-occ-diff">-3pp</span></div>
          <div className="al-occ-row al-occ-highlight"><span>销售</span><span className="al-occ-pct">~26%</span><span className="al-occ-diff">-4pp</span></div>
          <div className="al-occ-row al-occ-footer"><span>宽松定义差距</span><span className="al-occ-pct">仅 1pp</span><span className="al-occ-diff">最大 7pp</span></div>
        </div>
      </div>
    );
  }
  if (step === 3) {
    return (
      <div className="al-stage al-mgr-scene">
        <div className="ambient-orbs" />
        <div className="al-mgr-head"><span className="label-mono">LAYER 3 — UNEXPECTED</span></div>
        <div className="al-mgr-compare">
          <div className="al-mgr-card al-mgr-eng"><span className="al-mgr-label">软件工程师</span><span className="hero-num al-mgr-pct">30%</span></div>
          <div className="al-mgr-vs">vs</div>
          <div className="glow-card in al-mgr-card al-mgr-win"><span className="al-mgr-label">管理者</span><span className="hero-num al-mgr-pct al-mgr-pct-win">31%</span><span className="status-dot al-mgr-dot" /></div>
        </div>
        <div className="al-mgr-quote">
          <span className="label-mono">RESEARCH NOTE</span>
          <p className="al-mgr-text">"may reflect management skills that transfer to directing an agent"</p>
        </div>
      </div>
    );
  }
  if (step === 4) {
    return (
      <div className="al-stage al-div-scene">
        <div className="ambient-orbs" />
        <div className="al-div-head"><span className="label-mono">HUMAN-AI DIVISION</span></div>
        <div className="al-div-pipeline">
          <div className="al-div-node al-div-human"><span className="al-div-pct hero-num">70%</span><span className="al-div-label">人 · 规划决策</span><span className="al-div-sub">"做什么"</span></div>
          <svg className="al-div-arrow" viewBox="0 0 100 40"><line x1="5" y1="20" x2="85" y2="20" className="al-arrow-line" /><polygon points="85,12 95,20 85,28" className="al-arrow-head" /></svg>
          <div className="al-div-node al-div-ai"><span className="al-div-pct hero-num">80%</span><span className="al-div-label">AI · 执行决策</span><span className="al-div-sub">"怎么做"</span></div>
        </div>
        <div className="al-div-quote">人决定建什么，AI 决定怎么建</div>
      </div>
    );
  }
  if (step === 5) {
    return (
      <div className="al-stage al-shift-scene">
        <div className="ambient-orbs" />
        <div className="al-shift-head"><span className="label-mono">STRUCTURAL SHIFTS · 7 MONTHS</span></div>
        <div className="al-shift-grid">
          <div className="al-shift-card al-shift-down"><span className="al-shift-label">调试</span><span className="hero-num al-shift-num">33%→19%</span><span className="al-shift-tag">-42%</span></div>
          <div className="al-shift-card al-shift-up"><span className="al-shift-label">写作+数据</span><span className="hero-num al-shift-num">10%→20%</span><span className="al-shift-tag al-shift-tag-up">~2x</span></div>
          <div className="al-shift-card al-shift-up"><span className="al-shift-label">任务价值</span><span className="hero-num al-shift-num">+27%</span><span className="al-shift-tag al-shift-tag-up">UP</span></div>
        </div>
      </div>
    );
  }
  if (step === 6) {
    return (
      <div className="al-stage al-warn-scene">
        <div className="ambient-orbs" />
        <div className="window-frame is-mac in al-warn-win">
          <div className="wf-bar"><span className="wf-dots" /><span className="wf-title">⚠ research-warning.txt</span><span className="status-dot" /></div>
          <div className="wf-body al-warn-body">
            <p className="al-warn-label label-mono">RESEARCH TEAM CAVEAT</p>
            <p className="al-warn-text">如果随着时间推移，专业知识的回报开始下降，那将意味着模型正在开始提供用户目前所带来的那种关键判断力。</p>
            <div className="al-warn-note">
              <span className="al-warn-tag">CURRENT SNAPSHOT</span>
              <span className="al-warn-tag al-warn-tag-ghost">NOT PERMANENT</span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return null;
}
