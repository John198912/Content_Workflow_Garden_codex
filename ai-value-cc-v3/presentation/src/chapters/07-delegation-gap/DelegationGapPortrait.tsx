import type { ChapterStepProps } from "../../registry/types";
import "../_shared/PortraitShared.css";

export default function DelegationGapPortrait({ step }: ChapterStepProps) {
  if (step === 0) {
    return (
      <div className="pv-stage portrait-scene">
        <div className="portrait-safe pv-center" style={{ gap: "48px" }}>
          <div className="pv-kicker">DELEGATION GAP — THE HIDDEN FINDING</div>
          <div className="pv-row"><span className="pv-row-label">使用了 AI</span><span className="pv-row-val"><em>60%</em></span></div>
          <div className="pv-row pv-item-win"><span className="pv-row-label">完全委派给 AI</span><span className="pv-row-val"><em>0—20%</em></span></div>
          <div className="pv-quote" style={{ fontSize: "56px" }}>不是因为 AI 能力不够。是因为<em>人不敢</em>。</div>
        </div>
      </div>
    );
  }
  if (step === 1) {
    return (
      <div className="pv-stage portrait-scene">
        <div className="portrait-safe pv-center" style={{ gap: "48px" }}>
          <div className="pv-kicker">LAYER 1 — KNOW WHAT'S WORTH DOING</div>
          <div className="pv-hero-num"><em>01</em></div>
          <div className="pv-stack" style={{ gap: "20px" }}>
            <div className="pv-item">领域经验</div>
            <div className="pv-item">问题定义</div>
            <div className="pv-item pv-item-win">"好"的标准</div>
          </div>
          <div className="pv-body">五年以上 → 你多半已经有了，只是一直在低估它</div>
        </div>
      </div>
    );
  }
  if (step === 2) {
    return (
      <div className="pv-stage portrait-scene">
        <div className="portrait-safe pv-center" style={{ gap: "48px" }}>
          <div className="pv-kicker">LAYER 2 — DARE TO DELEGATE</div>
          <div className="pv-hero-num"><em>02</em></div>
          <div className="pv-stack" style={{ gap: "20px" }}>
            <div className="pv-item">怕出错</div>
            <div className="pv-item">怕失控</div>
            <div className="pv-item">怕"不够好"</div>
          </div>
          <div className="pv-body">只用 AI 改文案、写邮件 → 用大炮打蚊子</div>
        </div>
      </div>
    );
  }
  if (step === 3) {
    return (
      <div className="pv-stage portrait-scene">
        <div className="portrait-safe pv-center" style={{ gap: "48px" }}>
          <div className="pv-kicker">THE QUIET TRAP — SELF-AMPLIFYING</div>
          <div className="pv-stack" style={{ gap: "32px" }}>
            <div className="pv-body pv-item-win">✓ 专家螺旋：敢委派 → 省时间 → 做判断 → 更强 → 更敢委派</div>
            <div className="pv-body">✗ 新手螺旋：不敢 → 自己扛 → 没时间 → 更弱 → 更不敢</div>
          </div>
          <div className="pv-quote" style={{ fontSize: "48px" }}>你明明可以指挥 AI 做 <em>12 件事</em>，但你只让它做了 <em>5 件</em></div>
        </div>
      </div>
    );
  }
  if (step === 4) {
    return (
      <div className="pv-stage portrait-scene">
        <div className="portrait-safe pv-center" style={{ gap: "48px" }}>
          <div className="pv-kicker">THE CEILING</div>
          <div className="pv-quote" style={{ fontSize: "72px" }}>
            人机协作的天花板
          </div>
          <div className="pv-quote" style={{ fontSize: "56px" }}>
            不在 AI 的能力
          </div>
          <div className="pv-quote" style={{ fontSize: "72px" }}>
            在人的<em>委派意愿</em>
          </div>
        </div>
      </div>
    );
  }
  return null;
}
