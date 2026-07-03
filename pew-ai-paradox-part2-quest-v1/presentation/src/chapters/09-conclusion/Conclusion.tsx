import "./Conclusion.css";

export default function Conclusion({ step }: { step: number }) {
  return (
    <div className="cl-stage">
      {step === 0 && <ThenWhatScene />}
      {step === 1 && <RecapScene />}
      {step === 2 && <SchizoQuoteScene />}
      {step === 3 && <NextScene />}
    </div>
  );
}

/* ── Step 0: 知道了，然后呢？ ── */
function ThenWhatScene() {
  return (
    <div className="cl-then">
      <div className="cl-chapter-label">结论 · 09</div>
      <h2 className="cl-then-text">
        知道了，<br />
        <span className="cl-accent">然后呢？</span>
      </h2>
    </div>
  );
}

/* ── Step 1: 回顾总结 ── */
function RecapScene() {
  return (
    <div className="cl-recap">
      <div className="cl-recap-rule" />
      <div className="cl-recap-list">
        <div className="cl-recap-item">
          <span className="cl-recap-num cl-recap-num-accent">8</span>
          <span className="cl-recap-label">层恐惧</span>
        </div>
        <div className="cl-recap-dot">·</div>
        <div className="cl-recap-item">
          <span className="cl-recap-num">6</span>
          <span className="cl-recap-label">股推力</span>
        </div>
        <div className="cl-recap-dot">·</div>
        <div className="cl-recap-item">
          <span className="cl-recap-num">3</span>
          <span className="cl-recap-label">种机制</span>
        </div>
        <div className="cl-recap-dot">·</div>
        <div className="cl-recap-item">
          <span className="cl-recap-num">5</span>
          <span className="cl-recap-label">种根源</span>
        </div>
      </div>
      <p className="cl-recap-text">
        全是真实的。全在你不知道的地方运作。<br />
        全在同一个时间窗口汇聚。
      </p>
      <div className="cl-recap-rule" />
    </div>
  );
}

/* ── Step 2: 精分金句 ── */
function SchizoQuoteScene() {
  return (
    <div className="cl-schizo">
      <blockquote className="cl-schizo-text">
        你不是精分。<br />
        是这个<span className="cl-accent">时代</span>精分。
      </blockquote>
    </div>
  );
}

/* ── Step 3: 下期预告 ── */
function NextScene() {
  return (
    <div className="cl-next">
      <div className="cl-next-label">下期预告</div>
      <div className="cl-next-items">
        <div className="cl-next-item">
          <span className="cl-next-item-num">01</span>
          <span className="cl-next-item-text">一个重命名</span>
        </div>
        <div className="cl-next-item">
          <span className="cl-next-item-num">02</span>
          <span className="cl-next-item-text">一个方向感</span>
        </div>
        <div className="cl-next-item">
          <span className="cl-next-item-num">03</span>
          <span className="cl-next-item-text">一个你今天就能做的练习</span>
        </div>
      </div>
    </div>
  );
}
