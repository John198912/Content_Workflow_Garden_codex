import "./Acceleration.css";
interface Props { step: number }

export default function Acceleration({ step }: Props) {
  return (
    <div className="ac-stage">
      {step === 0 && (
        <div className="ac-timeline">
          <p className="ac-tl-label ac-anim-fade">Claude 能独立完成的任务时长</p>
          <div className="ac-tl-row ac-anim-r1"><span className="ac-tl-year">2024.3</span><span className="ac-tl-val hero-num">4m</span></div>
          <div className="ac-tl-row ac-anim-r2"><span className="ac-tl-year">2025.3</span><span className="ac-tl-val hero-num">1.5h</span></div>
          <div className="ac-tl-row ac-anim-r3"><span className="ac-tl-year">2026.3</span><span className="ac-tl-val hero-num">12h</span></div>
        </div>
      )}
      {step === 1 && (
        <div className="ac-center">
          <p className="ac-sub-label ac-anim-fade">倍增周期</p>
          <div className="ac-dbl ac-anim-dbl">
            <span className="ac-dbl-old hero-num">7 个月</span>
            <span className="ac-dbl-arrow">→</span>
            <span className="ac-dbl-new hero-num">4 个月</span>
          </div>
        </div>
      )}
      {step === 2 && (
        <div className="ac-where">
          <p className="ac-where-q ac-anim-rise">你的第五环在哪？</p>
          <div className="ac-where-cards ac-anim-cards">
            <div className="ac-where-card"><p className="ac-where-role">产品策略</p><p className="ac-where-fifth">"值不值得做"</p></div>
            <div className="ac-where-card"><p className="ac-where-role">内容创作</p><p className="ac-where-fifth">"什么值得写"</p></div>
          </div>
        </div>
      )}
      {step === 3 && (
        <div className="ac-center">
          <p className="ac-sub-label ac-anim-fade">细节一</p>
          <p className="ac-caveat ac-anim-rise">"代码行数是不完美的指标，<br/>可能高估了实际生产力的提升。"</p>
          <p className="ac-caveat-src ac-anim-fade-d">— Anthropic</p>
        </div>
      )}
      {step === 4 && (
        <div className="ac-marlin">
          <p className="ac-sub-label ac-anim-fade">细节二 · 代号 Marlin</p>
          <div className="ac-marlin-stats ac-anim-stats">
            <span className="ac-marlin-num hero-num">$280</span>
            <p className="ac-marlin-label">时薪 / 人类工程师</p>
          </div>
          <div className="ac-marlin-stats ac-anim-stats-d">
            <span className="ac-marlin-num hero-num">1000</span>
            <p className="ac-marlin-label">名 · 做 RLHF 标注</p>
          </div>
        </div>
      )}
      {step === 5 && (
        <div className="ac-center">
          <p className="ac-verdict ac-anim-rise">"自我进化"的供给侧<br/>依然深度依赖人类标注</p>
          <span className="ac-verdict-line rule ac-anim-line" />
          <p className="ac-bridge ac-anim-fade-d">这不是讽刺。这是诚实。</p>
        </div>
      )}
    </div>
  );
}
