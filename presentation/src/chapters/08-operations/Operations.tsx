import "./Operations.css";
interface Props { step: number }

export default function Operations({ step }: Props) {
  return (
    <div className="op-stage">
      {step === 0 && (
        <div className="op-matrix">
          <p className="op-matrix-title op-anim-fade">操作 ① · 二维矩阵法</p>
          <div className="op-matrix-grid op-anim-grid">
            <div className="op-matrix-cell" /><div className="op-matrix-cell op-matrix-head">AI 能做</div><div className="op-matrix-cell op-matrix-head">AI 做了就贬值</div>
            <div className="op-matrix-cell op-matrix-head">我做有溢价</div><div className="op-matrix-cell op-matrix-star">★ 核心</div><div className="op-matrix-cell op-matrix-star">★ 核心</div>
            <div className="op-matrix-cell op-matrix-head">我做没溢价</div><div className="op-matrix-cell op-matrix-muted">可替代</div><div className="op-matrix-cell">——</div>
          </div>
        </div>
      )}
      {step === 1 && (
        <div className="op-center">
          <p className="op-op-label op-anim-fade">操作 ② · 关系性资产盘点</p>
          <p className="op-q op-anim-rise">如果换成 AI 来做<br/>别人还愿意付同样的钱吗？</p>
          <span className="op-q-line rule op-anim-line" />
          <p className="op-coach op-anim-fade-d">
            企业教练：客户付高价<br/>
            因为你<strong>真正理解</strong>他的处境<br/>
            <em>那种理解不是算法</em>
          </p>
        </div>
      )}
      {step === 2 && (
        <div className="op-center">
          <p className="op-op-label op-anim-fade">操作 ③ · 守门人友好化</p>
          <p className="op-gate op-anim-rise">给核心作品做一个<br/><strong>公开的 for-AI 版本</strong></p>
          <span className="op-gate-line rule op-anim-line" />
          <p className="op-gate-sub op-anim-fade-d">
            57.4% 流量是机器人<br/>
            让 AI 理解你、推荐你
          </p>
        </div>
      )}
      {step === 3 && (
        <div className="op-finale">
          <p className="op-finale-intro op-anim-fade">三个数字</p>
          <div className="op-finale-nums op-anim-nums">
            <span className="op-finale-num hero-num">80%</span>
            <span className="op-finale-num hero-num">97%</span>
            <span className="op-finale-num hero-num">52×</span>
          </div>
          <p className="op-finale-verdict op-anim-verdict">
            AI 能写、能跑、能优化<br/>
            但<strong>不知道什么值得做</strong>
          </p>
          <p className="op-finale-you op-anim-you">
            这个"不知道"<br/>
            就是你的<strong>全部价值</strong>
          </p>
        </div>
      )}
      {step === 4 && (
        <div className="op-center">
          <p className="op-cta op-anim-rise">今晚回去做一件事</p>
          <span className="op-cta-line rule op-anim-line" />
          <p className="op-cta-em op-anim-cta">
            找到那个<br/>
            <strong>"我做才有溢价"</strong>的格子
          </p>
          <p className="op-cta-end op-anim-fade-d">然后把它变成你的核心</p>
        </div>
      )}
    </div>
  );
}
