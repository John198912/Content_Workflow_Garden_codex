import "./Powerlessness.css";

export default function Powerlessness({ step }: { step: number }) {
  return (
    <div className="pl-stage">
      {step === 0 && <DataScene />}
      {step === 1 && <ArendtScene />}
      {step === 2 && <DespairScene />}
      {step === 3 && <SurvivalScene />}
    </div>
  );
}

/* ── Step 0: 67% + 63% — 上下堆叠，左对齐 ── */
function DataScene() {
  return (
    <div className="pl-data">
      <div className="pl-data-stack">
        <div className="pl-data-row pl-data-row-top">
          <div className="pl-data-num">67<span className="pl-data-unit">%</span></div>
          <div className="pl-data-text">
            <div className="pl-data-label">不信任政府能</div>
            <div className="pl-data-label-bold">有效监管AI</div>
          </div>
        </div>
        <div className="pl-data-row pl-data-row-bottom">
          <div className="pl-data-num">63<span className="pl-data-unit">%</span></div>
          <div className="pl-data-text">
            <div className="pl-data-label">认为AI</div>
            <div className="pl-data-label-bold">进步太快</div>
          </div>
        </div>
      </div>
      <div className="pl-data-note">
        我知道危险，但我不觉得我能做什么。
      </div>
    </div>
  );
}

/* ── Step 1: 阿伦特 — 行动退化为顺从 ── */
function ArendtScene() {
  return (
    <div className="pl-arendt">
      <div className="pl-arendt-left">
        <div className="pl-arendt-name">
          <span className="pl-arendt-name-cn">阿伦特</span>
          <span className="pl-arendt-name-en">Arendt</span>
        </div>
        <div className="pl-arendt-sub">20世纪政治哲学家</div>
        <div className="pl-arendt-divider" />
        <h3 className="pl-arendt-concept">异化</h3>
        <div className="pl-arendt-flow">
          <span className="pl-arendt-from">"行动"</span>
          <span className="pl-arendt-arrow">→</span>
          <span className="pl-arendt-to">"顺从"</span>
        </div>
      </div>
      <div className="pl-arendt-right">
        <p className="pl-arendt-desc">
          当人们不再相信自己能影响公共事务，<br />
          人类开启新事物的能力——"行动"——<br />
          会退化为"顺从"。
        </p>
        <div className="pl-arendt-insight">
          你不是不关心AI的发展方向。<br />
          你是关心，但<span className="pl-accent">绝望</span>。
        </div>
      </div>
    </div>
  );
}

/* ── Step 2: 绝望感的反直觉效果 ── */
function DespairScene() {
  return (
    <div className="pl-despair">
      <div className="pl-despair-label">反直觉的效果</div>
      <h2 className="pl-despair-hero">
        绝望感<br />
        反而<em className="pl-accent">降低了</em><br />
        你的抵抗意志
      </h2>
    </div>
  );
}

/* ── Step 3: 金句 — 生存策略 ── */
function SurvivalScene() {
  return (
    <div className="pl-survival">
      <div className="pl-survival-rule" />
      <blockquote className="pl-survival-text">
        "反正挡不住，<br />
        不如学会用。"<br />
        这不是<span className="pl-survival-strike">投降</span>，<br />
        这是<span className="pl-accent">生存策略</span>。
      </blockquote>
      <p className="pl-survival-punch">
        但这是一条通往更深依赖的生存策略。
      </p>
      <div className="pl-survival-rule" />
    </div>
  );
}
