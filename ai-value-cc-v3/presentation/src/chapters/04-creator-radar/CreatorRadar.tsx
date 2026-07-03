import type { ChapterStepProps } from "../../registry/types";
import "./CreatorRadar.css";

export default function CreatorRadar({ step }: ChapterStepProps) {
  if (step === 0) {
    const stats = [["87%","AI 加速增长"], ["93%","更快产出"], ["57%","需大幅编辑"], ["81%","人工判断至关重要"], ["85%","个人声音"], ["58%","能与大团队竞争"]];
    return (
      <div className="cr-stage">
        <div className="ambient-orbs" />
        <div className="label-mono cr-head">SIGNAL 03 — ADOBE CREATORS' TOOLKIT · 16000+ · 8 COUNTRIES</div>
        <div className="cr-stats">
          {stats.map(([pct, label], i) => (
            <div key={i} className={"cr-stat" + (i === 3 || i === 2 ? " cr-stat-hl" : "")}>
              <span className="hero-num cr-stat-pct">{pct}</span>
              <span className="cr-stat-label">{label}</span>
            </div>
          ))}
        </div>
      </div>
    );
  }
  if (step === 1) {
    return (
      <div className="cr-stage">
        <div className="ambient-orbs" />
        <div className="label-mono cr-head">NARRATIVE INFLECTION — MIKE POLNER · ADOBE VP</div>
        <div className="cr-quote-panel">
          <p className="cr-quote-main">帮助创作者脱颖而出的品质——</p>
          <p className="cr-quote-words">
            <span className="cr-word">视角</span>
            <span className="cr-dot">·</span>
            <span className="cr-word">判断力</span>
            <span className="cr-dot">·</span>
            <span className="cr-word">品味</span>
          </p>
          <p className="cr-quote-sub">正在变得更有价值</p>
        </div>
        <div className="cr-shift">
          <span className="cr-shift-old">"AI 会替代创作者吗？"</span>
          <span className="cr-shift-arrow">→</span>
          <span className="cr-shift-new">"AI 如何放大你的独特性"</span>
        </div>
      </div>
    );
  }
  if (step === 2) {
    return (
      <div className="cr-stage">
        <div className="ambient-orbs" />
        <div className="label-mono cr-head">METHODOLOGY CAVEAT</div>
        <div className="window-frame is-mac in cr-caveat-win">
          <div className="wf-bar"><span className="wf-dots" /><span className="wf-title">methodology-notice.txt</span></div>
          <div className="wf-body cr-caveat-body">
            <p className="cr-caveat-text">调查对象明确限定为 <span className="cr-caveat-hl">"social-first creators"</span></p>
            <p className="cr-caveat-text">Adobe 新闻稿却用了不加限定的 <span className="cr-caveat-hl cr-caveat-warn">"creatives"</span></p>
            <div className="cr-caveat-note">
              <span className="status-dot" />
              <span className="label-mono">统计口径被放大 · 传统创意行业态度可能不同</span>
            </div>
          </div>
        </div>
      </div>
    );
  }
  if (step === 3) {
    return (
      <div className="cr-stage">
        <div className="ambient-orbs" />
        <div className="label-mono cr-head">CONTROL = PREREQUISITE FOR ADOPTION</div>
        <div className="cr-control">
          <div className="cr-control-stat">
            <span className="hero-num cr-control-pct">85%</span>
            <span className="cr-control-label">坚持最终决策留在创作者手里</span>
          </div>
          <div className="cr-control-mid">
            <span className="cr-control-not">不是抗拒自动化</span>
            <span className="cr-control-yes">是要求可以随时查看、编辑或撤销</span>
          </div>
          <div className="cr-control-conclusion">控制不是采纳的障碍，是采纳的前提</div>
        </div>
      </div>
    );
  }

  return null;
}
