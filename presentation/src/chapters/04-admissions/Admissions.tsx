import "./Admissions.css";
interface Props { step: number }

export default function Admissions({ step }: Props) {
  return (
    <div className="ad-stage">
      {step === 0 && (
        <div className="ad-center">
          <p className="ad-lead ad-anim-rise">数据不是最重要的部分</p>
          <span className="ad-lead-line rule ad-anim-line" />
          <p className="ad-lead-em ad-anim-rise-d">诚实才是</p>
        </div>
      )}
      {step === 1 && (
        <div className="ad-center">
          <p className="ad-src ad-anim-fade">Anthropic</p>
          <p className="ad-quote ad-anim-quote">
            "我们还没到递归自我进化的那一步。<br/>
            递归自我进化也不是不可避免的。"
          </p>
          <p className="ad-quote2 ad-anim-quote-d">
            "但它可能比大多数政府和机构<br/>
            准备好应对的时间<strong>更早到来</strong>。"
          </p>
        </div>
      )}
      {step === 2 && (
        <div className="ad-dual">
          <div className="ad-dual-card ad-anim-left">
            <span className="ad-dual-word">不是不可避免</span>
            <span className="ad-dual-tag">谦逊</span>
          </div>
          <div className="ad-dual-card ad-dual-accent ad-anim-right">
            <span className="ad-dual-word">可能更早到来</span>
            <span className="ad-dual-tag">紧迫</span>
          </div>
        </div>
      )}
      {step === 3 && (
        <div className="ad-center">
          <p className="ad-src ad-anim-fade">Mollick</p>
          <p className="ad-body ad-anim-rise">
            Co-Intelligence 那本书<br/>
            从来不是 AI 公司的长期愿景
          </p>
          <span className="ad-body-line rule ad-anim-line" />
          <p className="ad-body-sub ad-anim-fade-d">
            OpenAI 的公司章程写得很清楚<br/>
            目标是"超越人类的高度自主系统"
          </p>
        </div>
      )}
      {step === 4 && (
        <div className="ad-questions">
          <p className="ad-q-intro ad-anim-fade">他提了三个问题</p>
          <div className="ad-q-list">
            <p className="ad-q ad-anim-q1">什么时候该拒绝 AI 的帮助<br/>即使它真的能帮到你？</p>
            <p className="ad-q ad-anim-q2">什么时候该把钥匙<br/>完全交给它？</p>
            <p className="ad-q ad-q-em ad-anim-q3">当 AI 不再是你的助手<br/>而是你的读者、批评者、守门人时<br/>你怎么办？</p>
          </div>
        </div>
      )}
    </div>
  );
}
