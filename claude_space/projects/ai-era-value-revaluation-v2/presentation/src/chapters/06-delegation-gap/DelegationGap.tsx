import { MaskReveal } from "../../components/MaskReveal";
import type { ChapterStepProps } from "../../registry/types";
import "./DelegationGap.css";

function DelegationBar() {
  return (
    <div className="dg-bar-block">
      <div className="dg-bar-row">
        <span className="dg-bar-label">AI使用率</span>
        <div className="dg-bar-track">
          <div className="dg-bar-fill dg-bar-used" style={{ width: "60%" }} />
        </div>
        <span className="dg-bar-pct">60%</span>
      </div>
      <div className="dg-bar-row">
        <span className="dg-bar-label">全权委派</span>
        <div className="dg-bar-track">
          <div className="dg-bar-fill dg-bar-delegated" style={{ width: "15%" }} />
        </div>
        <span className="dg-bar-pct dg-accent">0-20%</span>
      </div>
      <p className="dg-bar-note">
        60%的工作中用了AI——但真正"你全权负责"的只有0-20%
      </p>
    </div>
  );
}

function CycleDiagram() {
  return (
    <div className="dg-cycle">
      <div className="dg-cycle-pair">
        <div className="dg-cycle-side dg-cycle-good">
          <span className="dg-cycle-title">专家路径 ↑</span>
          <div className="dg-cycle-steps">
            <span>敢委派</span><span className="dg-cycle-arr">→</span>
            <span>省时间</span><span className="dg-cycle-arr">→</span>
            <span>判断更强</span><span className="dg-cycle-arr">→</span>
            <span>更敢委派</span>
          </div>
        </div>
        <div className="dg-cycle-divider" />
        <div className="dg-cycle-side dg-cycle-bad">
          <span className="dg-cycle-title">新手路径 →</span>
          <div className="dg-cycle-steps">
            <span>不敢</span><span className="dg-cycle-arr">→</span>
            <span>自己扛</span><span className="dg-cycle-arr">→</span>
            <span>没时间</span><span className="dg-cycle-arr">→</span>
            <span>停滞</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function DelegationGap({ step }: ChapterStepProps) {
  /* Step 0 — title reveal */
  if (step === 0) {
    return (
      <div className="dg-scene dg-center">
        <div className="dg-title-block">
          <div className="dg-kicker">被多数人跳过的发现</div>
          <h1 className="dg-title-h">
            <MaskReveal show duration={1000}>
              <span className="dg-accent">委派缺口</span>
            </MaskReveal>
          </h1>
          <p className="dg-sub">Delegation Gap</p>
        </div>
      </div>
    );
  }

  /* Step 1 — the bar */
  if (step === 1) {
    return (
      <div className="dg-scene">
        <header className="dg-masthead">
          <span className="dg-kicker">THE GAP</span>
        </header>
        <hr className="rule" />
        <div className="dg-body">
          <h2 className="dg-h">大多数人只把0到20%的任务完全交给AI</h2>
          <DelegationBar />
          <p className="dg-note">不是AI能力不够。是人不放心。</p>
        </div>
      </div>
    );
  }

  /* Step 2 — two layers */
  if (step === 2) {
    return (
      <div className="dg-scene">
        <header className="dg-masthead">
          <span className="dg-kicker">判断力有两层</span>
        </header>
        <hr className="rule" />
        <div className="dg-body">
          <div className="dg-layer-box dg-layer-solid">
            <span className="dg-layer-num">第一层</span>
            <h2 className="dg-layer-h">知道什么值得做</h2>
            <p className="dg-layer-desc">领域经验 · 问题定义 · 对"好"的标准</p>
            <p className="dg-layer-foot">AI替代不了</p>
          </div>
          <div className="dg-layer-box dg-layer-dashed">
            <span className="dg-layer-num">第二层</span>
            <h2 className="dg-layer-h">敢把能交的交出去</h2>
            <p className="dg-layer-desc">怕出错 · 怕失控 · 怕被看出来 · 怕显得偷懒</p>
            <p className="dg-layer-foot dg-accent">用大炮打蚊子</p>
          </div>
        </div>
      </div>
    );
  }

  /* Step 3 — fear holding back */
  if (step === 3) {
    return (
      <div className="dg-scene dg-center">
        <div className="dg-fear-block">
          <div className="dg-fear-vis">
            <svg viewBox="0 0 300 180" className="dg-fear-svg">
              <rect x="30" y="40" width="240" height="100" rx="0" fill="var(--surface-2)" stroke="var(--rule)" strokeWidth="1" />
              <rect x="50" y="55" width="100" height="30" rx="0" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1" />
              <text x="100" y="75" textAnchor="middle" className="dg-fear-small-text" fill="var(--text-mute)">改改文案</text>
              <rect x="50" y="95" width="100" height="30" rx="0" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1" />
              <text x="100" y="115" textAnchor="middle" className="dg-fear-small-text" fill="var(--text-mute)">写写邮件</text>
              <rect x="170" y="55" width="80" height="70" rx="0" fill="var(--surface-3)" stroke="var(--rule)" strokeWidth="1" strokeDasharray="4,3" />
              <text x="210" y="95" textAnchor="middle" className="dg-fear-small-text" fill="var(--text-faint)">空闲</text>
            </svg>
          </div>
          <h2 className="dg-fear-h">你在用大炮打蚊子</h2>
          <p className="dg-note dg-center-text">明明可以指挥AI做12件事，只让它做了5件。不是不懂——是不敢。</p>
        </div>
      </div>
    );
  }

  /* Step 4 — cycle diagram */
  if (step === 4) {
    return (
      <div className="dg-scene">
        <header className="dg-masthead">
          <span className="dg-kicker">SELF-AMPLIFYING</span>
        </header>
        <hr className="rule" />
        <div className="dg-body">
          <h2 className="dg-h">这个差距会自我放大</h2>
          <CycleDiagram />
        </div>
      </div>
    );
  }

  /* Step 5 — ceiling */
  if (step === 5) {
    return (
      <div className="dg-scene dg-center">
        <div className="dg-ceil-block">
          <div className="dg-ceil-vis">
            <svg viewBox="0 0 300 200" className="dg-ceil-svg">
              <line x1="40" y1="60" x2="260" y2="60" stroke="var(--accent)" strokeWidth="3" strokeDasharray="8,4" />
              <text x="150" y="50" textAnchor="middle" className="dg-ceil-label">AI 能力天花板</text>
              <rect x="120" y="140" width="60" height="40" rx="0" fill="var(--surface-2)" stroke="var(--text)" strokeWidth="1" />
              <text x="150" y="163" textAnchor="middle" className="dg-ceil-label">人</text>
              <line x1="150" y1="140" x2="150" y2="60" stroke="var(--text-mute)" strokeWidth="1" strokeDasharray="2,2" />
              <rect x="135" y="90" width="30" height="15" rx="0" fill="var(--accent)" />
              <text x="150" y="102" textAnchor="middle" fill="var(--surface)" fontSize="7">锁</text>
            </svg>
          </div>
          <h2 className="dg-ceil-h">
            <MaskReveal show duration={900}>
              <span>人机协作天花板<br />不在AI，在人</span>
            </MaskReveal>
          </h2>
        </div>
      </div>
    );
  }

  /* Step 6 — transition */
  if (step === 6) {
    return (
      <div className="dg-scene dg-center">
        <div className="dg-next-block">
          <div className="dg-kicker">SO</div>
          <h2 className="dg-next-h">
            <MaskReveal show duration={900}>
              <span>价值的重新定价<br />不仅取决于AI能做什么</span>
            </MaskReveal>
          </h2>
          <hr className="rule" />
          <p className="dg-next-sub">还取决于你敢让AI做什么。</p>
        </div>
      </div>
    );
  }

  /* Step 7 — Adobe data connection + transition */
  return (
    <div className="dg-scene dg-center">
      <div className="dg-adobe-tie">
        <h2 className="dg-tie-h">
          <MaskReveal show duration={1000}>
            <span>Adobe的那85%</span>
          </MaskReveal>
        </h2>
        <p className="dg-tie-sub">
          创作者坚持最终决策权留在人手里。<br />
          <span className="dg-accent">44%需要随时编辑或撤销。</span><br />
          如果你随时要检查，你其实没有真正委派任何东西。
        </p>
        <hr className="rule" />
        <p className="dg-tie-next">接下来 · 三个层面的拐点</p>
      </div>
    </div>
  );
}
