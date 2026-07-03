import "./FiveRings.css";

interface Props {
  step: number;
}

export default function FiveRings({ step }: Props) {
  return (
    <div className="fr-stage">
      {/* step 0: intro */}
      {step === 0 && (
        <div className="fr-intro">
          <p className="fr-intro-label fr-anim-fade">Anthropic 自己画的地图</p>
          <span className="fr-intro-title fr-anim-title">五环图</span>
        </div>
      )}

      {/* step 1: ring 1 — 代码生成 */}
      {step === 1 && (
        <div className="fr-ring">
          <span className="fr-ring-id fr-anim-fade">第一环</span>
          <span className="fr-ring-name fr-anim-name">代码生成</span>
          <div className="fr-bar-track fr-anim-bar">
            <div className="fr-bar-fill" />
          </div>
          <p className="fr-ring-note fr-anim-fade-d">个位数 → 80%（一年半）</p>
        </div>
      )}

      {/* step 2: ring 2 — 代码审查 */}
      {step === 2 && (
        <div className="fr-ring">
          <span className="fr-ring-id fr-anim-fade">第二环</span>
          <span className="fr-ring-name fr-anim-name">代码审查与调试</span>
          <span className="fr-ring-big fr-anim-big">⅓</span>
          <p className="fr-ring-note fr-anim-fade-d">历史生产事故 Bug</p>
        </div>
      )}

      {/* step 3: ring 3 — 实验执行 */}
      {step === 3 && (
        <div className="fr-ring">
          <span className="fr-ring-id fr-anim-fade">第三环</span>
          <span className="fr-ring-name fr-anim-name">实验执行</span>
          <div className="fr-vs fr-anim-vs">
            <div className="fr-vs-side">
              <span className="fr-vs-num hero-num">97%</span>
              <p className="fr-vs-label">AI 代理</p>
              <p className="fr-vs-sub">800h · $18K</p>
            </div>
            <span className="fr-vs-sep rule" />
            <div className="fr-vs-side">
              <span className="fr-vs-num hero-num">23%</span>
              <p className="fr-vs-label">人类研究员</p>
              <p className="fr-vs-sub">一周</p>
            </div>
          </div>
        </div>
      )}

      {/* step 4: ring 4 — 研究导航 */}
      {step === 4 && (
        <div className="fr-ring">
          <span className="fr-ring-id fr-anim-fade">第四环</span>
          <span className="fr-ring-name fr-anim-name">研究导航</span>
          <div className="fr-dual fr-anim-dual">
            <div className="fr-dual-card">
              <span className="fr-dual-num hero-num">64%</span>
              <p className="fr-dual-label">129 个场景</p>
            </div>
            <div className="fr-dual-card fr-dual-warn">
              <span className="fr-dual-num hero-num">~20%</span>
              <p className="fr-dual-label">127 个场景独立检验</p>
            </div>
          </div>
        </div>
      )}

      {/* step 5: ring 5 — 目标选择 */}
      {step === 5 && (
        <div className="fr-ring">
          <span className="fr-ring-id fr-anim-fade">第五环</span>
          <span className="fr-ring-name fr-anim-name">目标选择与评估</span>
          <p className="fr-ring-quote fr-anim-quote">
            "In choosing goals,
            <br />
            Claude's judgment still has
            <br />
            large performance gaps."
          </p>
        </div>
      )}

      {/* step 6: summary */}
      {step === 6 && (
        <div className="fr-summary">
          <div className="fr-summary-rings fr-anim-rings">
            {[1, 2, 3, 4].map((i) => (
              <span key={i} className="fr-summary-dot fr-summary-closed" />
            ))}
            <span className="fr-summary-dot fr-summary-open" />
          </div>
          <p className="fr-summary-text fr-anim-text">
            前四环在快速闭合
            <br />
            第五环，目前还开着
          </p>
        </div>
      )}
    </div>
  );
}
