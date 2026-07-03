import "./Ballet.css";
interface Props { step: number }

export default function Ballet({ step }: Props) {
  return (
    <div className="bl-stage">
      {step === 0 && (
        <div className="bl-center">
          <p className="bl-epigraph bl-anim-fade">Phil Trammell · Epoch</p>
          <p className="bl-quote-main bl-anim-quote">"一个机器人明年变成很多机器人<br/><strong>但芭蕾舞者的数量不变</strong>"</p>
        </div>
      )}
      {step === 1 && (
        <div className="bl-experiment">
          <p className="bl-exp-title bl-anim-fade">Imas 艺术版画实验 · 支付意愿</p>
          <div className="bl-exp-conds">
            <div className="bl-cond bl-anim-c1"><span className="bl-cond-tag">A</span><p className="bl-cond-desc">1 份 · 人类创作</p><span className="bl-cond-price hero-num bl-accent">高价</span></div>
            <div className="bl-cond bl-anim-c2"><span className="bl-cond-tag">B</span><p className="bl-cond-desc">500 份 · 人类创作</p><span className="bl-cond-price hero-num bl-muted">大跌</span></div>
            <div className="bl-cond bl-anim-c3"><span className="bl-cond-tag">C</span><p className="bl-cond-desc">500 份 · AI 创作</p><span className="bl-cond-price hero-num">不变</span></div>
          </div>
        </div>
      )}
      {step === 2 && (
        <div className="bl-vs">
          <div className="bl-vs-card bl-anim-left">
            <span className="bl-vs-tag">B · 500 份人类</span>
            <span className="bl-vs-arrow hero-num bl-muted">↓</span>
            <p className="bl-vs-reason">"连接感"消失</p>
          </div>
          <div className="bl-vs-card bl-anim-right">
            <span className="bl-vs-tag">C · 500 份 AI</span>
            <span className="bl-vs-arrow hero-num">→</span>
            <p className="bl-vs-reason">没有连接溢价可失去</p>
          </div>
        </div>
      )}
      {step === 3 && (
        <div className="bl-center">
          <p className="bl-conclusion bl-anim-rise">人们为"人类创作"支付溢价</p>
          <span className="bl-conclusion-line rule bl-anim-line" />
          <p className="bl-conclusion-sub bl-anim-fade-d">不只是因为稀缺<br/>而是因为对<strong>共情、连接</strong>的内在偏好</p>
        </div>
      )}
      {step === 4 && (
        <div className="bl-center">
          <p className="bl-sector-label bl-anim-fade">关系性部门 · Relational Sector</p>
          <div className="bl-sector-list bl-anim-list">
            <span className="bl-sector-item">芭蕾舞者</span>
            <span className="bl-sector-item">咖啡师</span>
            <span className="bl-sector-item">心理治疗师</span>
          </div>
          <p className="bl-sector-desc bl-anim-fade-d">"人类在回路中"本身就是价值</p>
        </div>
      )}
      {step === 5 && (
        <div className="bl-center">
          <p className="bl-logic bl-anim-rise">不是"AI 做不了"</p>
          <span className="bl-logic-line rule bl-anim-line" />
          <p className="bl-logic-em bl-anim-rise-d">消费者在乎是不是人做的</p>
          <p className="bl-logic-sub bl-anim-fade-d2">换成 AI，价值就下降</p>
        </div>
      )}
      {step === 6 && (
        <div className="bl-center">
          <div className="bl-defs bl-anim-rise">
            <div className="bl-def bl-def-muted"><span className="bl-def-tag">供给侧</span><p className="bl-def-text">"AI 能做什么"</p></div>
            <span className="bl-def-arrow">→</span>
            <div className="bl-def"><span className="bl-def-tag bl-accent">需求侧</span><p className="bl-def-text">"人们在乎什么"</p></div>
          </div>
        </div>
      )}
    </div>
  );
}
