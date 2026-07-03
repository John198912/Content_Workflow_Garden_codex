import type { ChapterStepProps } from "../../registry/types";
import "./DelegationGap.css";

export default function DelegationGap({ step }: ChapterStepProps) {
  if (step === 0) {
    return (
      <div className="dg-stage">
        <div className="ambient-orbs" />
        <div className="label-mono dg-head">DELEGATION GAP — THE HIDDEN FINDING</div>
        <div className="dg-gauge">
          <div className="dg-gauge-row"><span className="dg-gauge-label">使用了 AI</span><div className="dg-gauge-bar"><div className="dg-gauge-fill dg-fill-used" style={{width:"60%"}} /><span className="hero-num dg-gauge-pct">60%</span></div></div>
          <div className="dg-gauge-row"><span className="dg-gauge-label">完全委派给 AI</span><div className="dg-gauge-bar"><div className="dg-gauge-fill dg-fill-delegate" style={{width:"15%"}} /><span className="hero-num dg-gauge-pct dg-pct-gap">0—20%</span></div></div>
        </div>
        <div className="glow-card in dg-reason"><span className="dg-reason-text">不是因为 AI 能力不够。是因为人不敢。</span></div>
      </div>
    );
  }
  if (step === 1) {
    return (
      <div className="dg-stage">
        <div className="ambient-orbs" />
        <div className="label-mono dg-head">LAYER 1 — KNOW WHAT'S WORTH DOING</div>
        <div className="dg-layer">
          <div className="dg-layer-num">01</div>
          <div className="dg-layer-content">
            <p className="dg-layer-title">知道什么值得做</p>
            <div className="dg-layer-items">
              <span className="dg-item">领域经验</span>
              <span className="dg-item">问题定义</span>
              <span className="dg-item">"好"的标准</span>
            </div>
            <p className="dg-layer-note">五年以上 → 你多半已经有了，只是一直在低估它</p>
          </div>
        </div>
      </div>
    );
  }
  if (step === 2) {
    return (
      <div className="dg-stage">
        <div className="ambient-orbs" />
        <div className="label-mono dg-head">LAYER 2 — DARE TO DELEGATE</div>
        <div className="dg-layer">
          <div className="dg-layer-num">02</div>
          <div className="dg-layer-content">
            <p className="dg-layer-title">敢把能交的交出去</p>
            <div className="dg-fears">
              <span className="dg-fear">怕出错</span>
              <span className="dg-fear">怕失控</span>
              <span className="dg-fear">怕"不够好"</span>
            </div>
            <p className="dg-layer-note dg-layer-warn">只用 AI 改文案、写邮件 → 用大炮打蚊子</p>
          </div>
        </div>
      </div>
    );
  }
  if (step === 3) {
    return (
      <div className="dg-stage">
        <div className="ambient-orbs" />
        <div className="label-mono dg-head">THE QUIET TRAP — SELF-AMPLIFYING</div>
        <div className="dg-spirals">
          <div className="dg-spiral dg-spiral-up">
            <div className="dg-spiral-title">专家螺旋</div>
            <div className="dg-spiral-chain"><span>敢委派</span><span>→</span><span>省时间</span><span>→</span><span>做判断</span><span>→</span><span>更强</span><span>→</span><span className="dg-spiral-win">更敢委派</span></div>
          </div>
          <div className="dg-spiral dg-spiral-down">
            <div className="dg-spiral-title">新手螺旋</div>
            <div className="dg-spiral-chain"><span>不敢</span><span>→</span><span>自己扛</span><span>→</span><span>没时间</span><span>→</span><span>更弱</span><span>→</span><span className="dg-spiral-lose">更不敢</span></div>
          </div>
        </div>
        <div className="dg-trap-note">你明明可以指挥 AI 做 12 件事，但你只让它做了 5 件</div>
      </div>
    );
  }
  if (step === 4) {
    return (
      <div className="dg-stage">
        <div className="ambient-orbs" />
        <div className="label-mono dg-head">THE CEILING</div>
        <div className="glow-card in dg-ceiling">
          <p className="dg-ceiling-text">人机协作的天花板</p>
          <p className="dg-ceiling-sub">不在 AI 的能力</p>
          <p className="dg-ceiling-final">在人的委派意愿</p>
        </div>
      </div>
    );
  }

  return null;
}
