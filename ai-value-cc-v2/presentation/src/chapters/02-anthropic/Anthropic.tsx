import type { ChapterStepProps } from "../../registry/types";
import "./Anthropic.css";

/**
 * Chapter 2 · anthropic — 40万次数据的三层发现
 * CSS prefix: .an-   ·   7 steps (0–6)   ·   theme: newsroom-v2
 */
export default function Anthropic({ step }: ChapterStepProps) {
  /* ── step 0: data-scale hero — 40万/23.5万/7个月 ── */
  if (step === 0) {
    return (
      <div className="an-stage an-hero-scene">
        <div className="an-mesh" />
        <span className="an-hero-kicker kicker">Anthropic 经济学论文 · 2026.06.16</span>
        <div className="an-hero-trio">
          <div className="an-hero-cell an-anim-rise1">
            <span className="an-hero-num hero-num">40万</span>
            <span className="an-hero-cap label-mono">次 Claude Code 会话</span>
          </div>
          <span className="an-hero-sep an-anim-rise2" aria-hidden />
          <div className="an-hero-cell an-anim-rise2">
            <span className="an-hero-num hero-num">23.5万</span>
            <span className="an-hero-cap label-mono">覆盖用户</span>
          </div>
          <span className="an-hero-sep an-anim-rise3" aria-hidden />
          <div className="an-hero-cell an-anim-rise3">
            <span className="an-hero-num hero-num">7个月</span>
            <span className="an-hero-cap label-mono">2025.10 – 2026.04</span>
          </div>
        </div>
        <p className="an-hero-foot">
          Claude Sonnet 4.6 系统分类 — 专业度 / 职业 / 成功判定 / 失败信号
        </p>
      </div>
    );
  }

  /* ── step 1: layer 1 — expert vs novice leverage ── */
  if (step === 1) {
    return (
      <div className="an-stage an-lever-scene">
        <div className="an-mesh" />
        <div className="an-lever-head">
          <span className="kicker an-anim-fade">第一层 · 专家的 AI 杠杆</span>
          <h2 className="an-lever-title">
            专家每次指令的产出，是新手的 <em>2–5 倍</em>
          </h2>
        </div>
        <div className="an-lever-chart">
          <div className="an-lever-col">
            <span className="an-lever-num hero-num">3200字</span>
            <div className="an-lever-bar an-lever-bar-expert" style={{ "--bar-h": "320px" } as React.CSSProperties} />
            <span className="an-lever-label">专家</span>
            <span className="an-lever-sub label-mono">12 动作 / 次</span>
          </div>
          <div className="an-lever-col">
            <span className="an-lever-num hero-num">600字</span>
            <div className="an-lever-bar an-lever-bar-novice" style={{ "--bar-h": "60px" } as React.CSSProperties} />
            <span className="an-lever-label">新手</span>
            <span className="an-lever-sub label-mono">5 动作 / 次</span>
          </div>
          <div className="an-lever-callout">
            <span className="an-callout-big hero-num">2–5×</span>
            <span className="an-callout-sub">产出差距 · 所有任务区间成立</span>
            <span className="an-callout-stat">
              每提升一个专业度等级 → 输出 +13%
            </span>
            <span className="an-callout-p label-mono">p&lt;0.001</span>
          </div>
        </div>
      </div>
    );
  }

  /* ── step 2: layer 2 — occupation matters less ── */
  if (step === 2) {
    return (
      <div className="an-stage an-occ-scene">
        <div className="an-mesh" />
        <div className="an-occ-head">
          <span className="kicker">第二层 · 职业背景的影响</span>
          <h2 className="an-occ-title">远比你以为的小</h2>
        </div>
        <div className="an-occ-compare">
          <div className="an-occ-group an-occ-anim1">
            <span className="an-occ-pct hero-num">30%</span>
            <span className="an-occ-label">软件职业</span>
          </div>
          <div className="an-occ-gap">
            <span className="an-occ-gap-num hero-num">5pp</span>
            <span className="an-occ-gap-text">差距仅 5 个百分点</span>
          </div>
          <div className="an-occ-group an-occ-anim2">
            <span className="an-occ-pct an-occ-pct-accent hero-num">26%</span>
            <span className="an-occ-label">非软件职业</span>
          </div>
        </div>
        <div className="an-occ-roles">
          <span className="an-occ-role">律师</span>
          <span className="an-occ-role">产品经理</span>
          <span className="an-occ-role">销售</span>
        </div>
      </div>
    );
  }

  /* ── step 3: layer 3 — managers slightly higher ── */
  if (step === 3) {
    return (
      <div className="an-stage an-mgr-scene">
        <div className="an-mesh" />
        <span className="an-mgr-kicker kicker">第三层 · 最让人意外</span>
        <div className="an-mgr-reversal">
          <div className="an-mgr-side an-mgr-anim1 an-mgr-winner">
            <span className="an-mgr-num hero-num" style={{ color: "var(--accent)" }}>↑</span>
            <span className="an-mgr-name">管理者</span>
          </div>
          <span className="an-mgr-vs">vs</span>
          <div className="an-mgr-side an-mgr-anim2">
            <span className="an-mgr-num hero-num">↓</span>
            <span className="an-mgr-name">软件工程师</span>
          </div>
        </div>
        <p className="an-mgr-quote">
          管理者的已验证成功率，略高于软件工程师。也许管理技能——任务委派、清晰指定、结果确认——天然可迁移到与 AI 交互中。
        </p>
      </div>
    );
  }

  /* ── step 4: human-AI division ── */
  if (step === 4) {
    return (
      <div className="an-stage an-div-scene">
        <div className="an-mesh" />
        <div className="an-div-head">
          <span className="kicker">人机分工</span>
          <h2 className="an-div-title">人决定建什么，AI 决定怎么建</h2>
        </div>
        <div className="an-div-split">
          <div className="an-div-half an-div-anim1">
            <span className="an-div-pct an-div-pct-human hero-num">70%</span>
            <span className="an-div-role-label">人</span>
            <span className="an-div-action">规划决策 · 决定"做什么"</span>
          </div>
          <div className="an-div-half an-div-anim2">
            <span className="an-div-pct an-div-pct-ai hero-num">80%</span>
            <span className="an-div-role-label">Claude</span>
            <span className="an-div-action">执行决策 · 决定"怎么做"</span>
          </div>
        </div>
        <p className="an-div-quote">
          People decide <em>what</em> to build,<br />and the agent decides <em>how</em> to build it.
        </p>
      </div>
    );
  }

  /* ── step 5: structural changes ── */
  if (step === 5) {
    return (
      <div className="an-stage an-trend-scene">
        <div className="an-mesh" />
        <div className="an-trend-head">
          <span className="kicker">七个月结构性变化</span>
          <h2 className="an-trend-title">调试在降，判断在升</h2>
        </div>
        <div className="an-trend-grid">
          <div className="an-trend-card an-trend-anim1">
            <span className="an-trend-label">调试时间</span>
            <div className="an-trend-bars">
              <div className="an-trend-bar">
                <div className="an-trend-bar-fill an-trend-bar-from" style={{ "--from-h": "165px" } as React.CSSProperties} />
                <span className="an-trend-pct">33%</span>
              </div>
              <div className="an-trend-bar">
                <div className="an-trend-bar-fill an-trend-bar-to-down" style={{ "--to-h": "95px" } as React.CSSProperties} />
                <span className="an-trend-pct">19%</span>
              </div>
            </div>
            <span className="an-trend-delta an-trend-delta-down hero-num">-42%</span>
          </div>
          <div className="an-trend-card an-trend-anim2">
            <span className="an-trend-label">写作 & 数据分析</span>
            <div className="an-trend-bars">
              <div className="an-trend-bar">
                <div className="an-trend-bar-fill an-trend-bar-from" style={{ "--from-h": "50px" } as React.CSSProperties} />
                <span className="an-trend-pct">10%</span>
              </div>
              <div className="an-trend-bar">
                <div className="an-trend-bar-fill an-trend-bar-to-up" style={{ "--to-h": "100px" } as React.CSSProperties} />
                <span className="an-trend-pct">20%</span>
              </div>
            </div>
            <span className="an-trend-delta an-trend-delta-up hero-num">~2×</span>
          </div>
          <div className="an-trend-card an-trend-anim3">
            <span className="an-trend-label">平均任务价值</span>
            <div className="an-trend-bars">
              <div className="an-trend-bar">
                <div className="an-trend-bar-fill an-trend-bar-from" style={{ "--from-h": "100px" } as React.CSSProperties} />
                <span className="an-trend-pct">基线</span>
              </div>
              <div className="an-trend-bar">
                <div className="an-trend-bar-fill an-trend-bar-to-up" style={{ "--to-h": "127px" } as React.CSSProperties} />
                <span className="an-trend-pct">+27%</span>
              </div>
            </div>
            <span className="an-trend-delta an-trend-delta-up hero-num">+27%</span>
          </div>
        </div>
      </div>
    );
  }

  /* ── step 6: warning — spotlight + pulse ── */
  return (
    <div className="an-stage an-warn-scene">
      <div className="an-mesh" />
      <div className="an-warn-spotlight" />
      <div className="an-warn-inner">
        <div className="an-warn-label">
          <span className="an-warn-dot" />
          研究团队的警告
        </div>
        <p className="an-warn-quote">
          如果随着时间推移，专业知识的回报开始下降，那将意味着模型正在开始提供用户目前所带来的那种关键判断力。
        </p>
        <p className="an-warn-coda">这是当前快照，不是永久规律。这个"如果"很重要，结尾会回来。</p>
      </div>
    </div>
  );
}
