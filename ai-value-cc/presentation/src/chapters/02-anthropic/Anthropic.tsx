import type { ChapterStepProps } from "../../registry/types";
import "./Anthropic.css";

/**
 * Chapter 2 · anthropic — 40 万次数据的三层发现
 * CSS prefix: .an-   ·   7 steps (0–6)   ·   theme: newsroom
 *
 * 每步主导动作各不相同（rise / bar-grow / sweep / pivot / split-wipe /
 * morph-pop / curtain-reveal），避免全章一种动画。
 */
export default function Anthropic({ step }: ChapterStepProps) {
  /* ── step 0: data-scale hero — 40万 / 23.5万 / 7个月 ── */
  if (step === 0) {
    return (
      <div className="an-stage an-hero-scene">
        <span className="kicker an-hero-kicker an-anim-drop">
          Anthropic 经济学论文 · 2026.06.16
        </span>
        <div className="an-hero-trio">
          <div className="an-hero-cell an-anim-rise1">
            <span className="an-hero-num hero-num">40万</span>
            <span className="label-mono an-hero-cap">次 Claude Code 会话</span>
          </div>
          <span className="an-hero-sep an-anim-sep1" aria-hidden />
          <div className="an-hero-cell an-anim-rise2">
            <span className="an-hero-num hero-num">23.5万</span>
            <span className="label-mono an-hero-cap">覆盖用户</span>
          </div>
          <span className="an-hero-sep an-anim-sep2" aria-hidden />
          <div className="an-hero-cell an-anim-rise3">
            <span className="an-hero-num hero-num">7个月</span>
            <span className="label-mono an-hero-cap">2025.10 – 2026.04</span>
          </div>
        </div>
        <p className="an-hero-foot an-anim-fade-d">
          Claude Sonnet 4.6 系统分类 — 专业度 / 职业 / 成功判定 / 失败信号
        </p>
      </div>
    );
  }

  /* ── step 1: layer 1 — expert vs novice leverage ── */
  if (step === 1) {
    return (
      <div className="an-stage an-lever-scene">
        <div className="an-lever-head">
          <span className="kicker an-anim-drop">第一层 · 专家的 AI 杠杆</span>
          <h2 className="an-lever-title an-anim-fade-d">
            专家每次指令的产出，是新手的 <em>2–5 倍</em>
          </h2>
        </div>
        <div className="an-lever-chart">
          <div className="an-lever-col an-anim-lever1">
            <span className="an-lever-num hero-num">3200字</span>
            <div className="an-lever-bar an-lever-bar-expert" />
            <span className="an-lever-label">专家</span>
            <span className="label-mono an-lever-sub">12 动作 / 次</span>
          </div>
          <div className="an-lever-col an-anim-lever2">
            <span className="an-lever-num hero-num">600字</span>
            <div className="an-lever-bar an-lever-bar-novice" />
            <span className="an-lever-label">新手</span>
            <span className="label-mono an-lever-sub">5 动作 / 次</span>
          </div>
          <div className="an-lever-callout an-anim-callout">
            <span className="an-callout-big hero-num">2–5×</span>
            <span className="an-callout-sub">产出差距 · 所有任务区间成立</span>
            <span className="an-callout-stat">
              每提升一个专业度等级 → 输出 +13%
            </span>
            <span className="label-mono an-callout-p">{"p<0.001"}</span>
          </div>
        </div>
      </div>
    );
  }

  /* ── step 2: layer 2 — occupation matters less ── */
  if (step === 2) {
    return (
      <div className="an-stage an-occ-scene">
        <div className="an-occ-head">
          <span className="kicker an-anim-drop">第二层 · 职业背景的影响</span>
          <h2 className="an-occ-title an-anim-fade-d">
            远比你以为的 <em>小</em>
          </h2>
        </div>
        <div className="an-occ-bars">
          <div className="an-occ-row an-anim-sweep1">
            <span className="an-occ-name">软件职业</span>
            <div className="an-occ-track">
              <div className="an-occ-fill an-fill-30" />
              <span className="an-occ-val hero-num">30%</span>
            </div>
          </div>
          <div className="an-occ-row an-anim-sweep2">
            <span className="an-occ-name">非软件职业</span>
            <div className="an-occ-track">
              <div className="an-occ-fill an-fill-26" />
              <span className="an-occ-val hero-num">26%</span>
            </div>
          </div>
          <div className="an-occ-gap an-anim-fade-d">
            <span className="an-gap-num hero-num">5pp</span>
            <span className="an-gap-sub">
              严格定义差距 · 宽松定义下仅差 1pp · 十大群体最大差 7pp
            </span>
          </div>
        </div>
        <div className="an-occ-tags an-anim-rise-d">
          <span className="an-tag">律师</span>
          <span className="an-tag">产品经理</span>
          <span className="an-tag">销售</span>
          <span className="an-tag-note">
            这些“不会写代码”的人，用 AI 编程的结果 ≈ 程序员
          </span>
        </div>
      </div>
    );
  }

  /* ── step 3: layer 3 — managers edge out engineers ── */
  if (step === 3) {
    return (
      <div className="an-stage an-mgr-scene">
        <div className="an-mgr-head">
          <span className="kicker an-anim-drop">第三层 · 最让人意外</span>
          <h2 className="an-mgr-title an-anim-fade-d">
            管理者的已验证成功率，<em>略高于</em>软件工程师
          </h2>
        </div>
        <div className="an-mgr-chart">
          <span className="label-mono an-mgr-axis an-anim-fade-d">已验证成功率</span>
          <div className="an-mgr-plot">
            <div className="an-mgr-bar an-mgr-bar-eng an-anim-mgr2" />
            <div className="an-mgr-bar an-mgr-bar-mgr an-anim-mgr1" />
            <div className="an-mgr-marker an-anim-marker">
              <span className="an-mgr-marker-line" aria-hidden />
              <span className="an-mgr-marker-drop" aria-hidden />
              <span className="an-mgr-marker-txt">略高于</span>
            </div>
            <span className="an-mgr-label an-mgr-label-mgr">管理者</span>
            <span className="an-mgr-label an-mgr-label-eng">软件工程师</span>
          </div>
        </div>
        <div className="an-mgr-note an-anim-fade-d">
          <span className="an-mgr-quote">
            “may reflect management skills that transfer to directing an agent”
          </span>
          <span className="an-mgr-note-sub">
            研究团队审慎解释 · 任务委派 / 清晰指定 / 结果确认 — 天然可迁移到与 AI 交互
          </span>
        </div>
      </div>
    );
  }

  /* ── step 4: human–AI division ── */
  if (step === 4) {
    return (
      <div className="an-stage an-div-scene">
        <div className="an-div-head">
          <span className="kicker an-anim-drop">人机分工</span>
        </div>
        <div className="an-div-split">
          <div className="an-div-half an-div-human an-anim-wipe-left">
            <span className="an-div-who">人</span>
            <span className="an-div-pct hero-num">70%</span>
            <span className="label-mono an-div-role">规划决策 · 决定做什么</span>
          </div>
          <span className="an-div-seam an-anim-seam" aria-hidden />
          <div className="an-div-half an-div-ai an-anim-wipe-right">
            <span className="an-div-who">Claude</span>
            <span className="an-div-pct hero-num">80%</span>
            <span className="label-mono an-div-role">执行决策 · 决定怎么做</span>
          </div>
        </div>
        <blockquote className="an-div-quote an-anim-quote">
          <p className="an-div-cn">人决定建什么，AI 决定怎么建</p>
          <p className="an-div-en">
            “people decide what to build, and the agent decides how to build it.”
          </p>
        </blockquote>
      </div>
    );
  }

  /* ── step 5: structural changes over 7 months ── */
  if (step === 5) {
    return (
      <div className="an-stage an-str-scene">
        <div className="an-str-head">
          <span className="kicker an-anim-drop">七个月的结构性变化</span>
        </div>
        <div className="an-str-rows">
          <div className="an-str-row an-anim-str1">
            <span className="an-str-name">调试时间</span>
            <div className="an-str-pair">
              <div className="an-str-bar an-str-before an-w33" />
              <span className="an-str-arrow" aria-hidden>→</span>
              <div className="an-str-bar an-str-after an-w19" />
            </div>
            <span className="an-str-delta an-delta-down">
              <span className="an-delta-big">↓42%</span>
              <span className="label-mono an-delta-detail">33% → 19%</span>
            </span>
          </div>
          <div className="an-str-row an-anim-str2">
            <span className="an-str-name">写作 / 数据分析</span>
            <div className="an-str-pair">
              <div className="an-str-bar an-str-before an-w10" />
              <span className="an-str-arrow" aria-hidden>→</span>
              <div className="an-str-bar an-str-after an-w20" />
            </div>
            <span className="an-str-delta an-delta-up">
              <span className="an-delta-big">2×</span>
              <span className="label-mono an-delta-detail">10% → 20% · 翻倍</span>
            </span>
          </div>
          <div className="an-str-row an-anim-str3">
            <span className="an-str-name">平均任务价值</span>
            <div className="an-str-pair">
              <div className="an-str-bar an-str-before an-w100" />
              <span className="an-str-arrow" aria-hidden>→</span>
              <div className="an-str-bar an-str-after an-w127" />
            </div>
            <span className="an-str-delta an-delta-up">
              <span className="an-delta-big">+27%</span>
              <span className="label-mono an-delta-detail">100 → 127</span>
            </span>
          </div>
        </div>
      </div>
    );
  }

  /* ── step 6: warning “如果” ── */
  return (
    <div className="an-stage an-warn-scene">
      <span className="kicker an-warn-kicker an-anim-drop">
        研究团队自己写的一段 · 必须读
      </span>
      <div className="pull-quote an-warn-quote an-anim-curtain">
        <p className="an-warn-l1">
          如果随着时间推移，<em className="an-warn-em">专业知识的回报</em>开始下降，
        </p>
        <p className="an-warn-l2">那将意味着模型正在开始提供</p>
        <p className="an-warn-l3">
          用户目前所带来的那种<em className="an-warn-em">关键判断力</em>。
        </p>
      </div>
      <p className="an-warn-foot an-anim-fade-d">
        这是当前快照，不是永久规律 — 这个“如果”很重要，结尾会回来
      </p>
    </div>
  );
}
