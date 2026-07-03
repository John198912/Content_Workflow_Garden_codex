import type { ChapterStepProps } from "../../registry/types";
import "../_shared/PortraitShared.css";

export default function CreatorRadarPortrait({ step }: ChapterStepProps) {
  if (step === 0) {
    const stats = [["87%","AI 加速增长"], ["93%","更快产出"], ["57%","需大幅编辑"], ["81%","人工判断至关重要"], ["85%","个人声音"], ["58%","能与大团队竞争"]];
    return (
      <div className="pv-stage portrait-scene">
        <div className="portrait-safe pv-center" style={{ gap: "40px" }}>
          <div className="pv-kicker">SIGNAL 03 — ADOBE CREATORS · 16000+ · 8 COUNTRIES</div>
          <div className="pv-stack" style={{ gap: "20px" }}>
            {stats.map(([pct, label], i) => (
              <div key={i} className={`pv-row ${i === 3 || i === 2 ? "pv-item-win" : ""}`}>
                <span className="pv-row-val" style={{ fontSize: "40px" }}>{pct}</span>
                <span className="pv-body">{label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }
  if (step === 1) {
    return (
      <div className="pv-stage portrait-scene">
        <div className="portrait-safe pv-center" style={{ gap: "48px" }}>
          <div className="pv-kicker">NARRATIVE INFLECTION — MIKE POLNER · ADOBE VP</div>
          <div className="pv-quote" style={{ fontSize: "72px" }}>
            <em>视角</em> · <em>判断力</em> · <em>品味</em>
          </div>
          <div className="pv-body">正在变得更有价值</div>
        </div>
      </div>
    );
  }
  if (step === 2) {
    return (
      <div className="pv-stage portrait-scene">
        <div className="portrait-safe pv-center" style={{ gap: "48px" }}>
          <div className="pv-kicker">METHODOLOGY CAVEAT</div>
          <div className="pv-body">
            调查对象限定为 <span style={{ color: "var(--accent)" }}>"social-first creators"</span>，
            但新闻稿用了不加限定的 <span style={{ color: "var(--accent)" }}>"creatives"</span>。
          </div>
          <div className="pv-body">统计口径被放大 · 传统创意行业态度可能不同</div>
        </div>
      </div>
    );
  }
  if (step === 3) {
    return (
      <div className="pv-stage portrait-scene">
        <div className="portrait-safe pv-center" style={{ gap: "48px" }}>
          <div className="pv-kicker">CONTROL = PREREQUISITE</div>
          <div className="pv-hero-num"><em>85%</em></div>
          <div className="pv-body">坚持最终决策留在创作者手里</div>
          <div className="pv-quote" style={{ fontSize: "56px" }}>控制不是采纳的障碍，是采纳的<em>前提</em></div>
        </div>
      </div>
    );
  }
  return null;
}
