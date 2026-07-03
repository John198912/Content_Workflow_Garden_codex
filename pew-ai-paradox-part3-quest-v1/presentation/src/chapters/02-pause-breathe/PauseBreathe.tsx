import "./PauseBreathe.css";

export default function PauseBreathe({ step }: { step: number }) {
  return (
    <div className="pb-stage">
      {step === 0 && <AnxietyScene />}
      {step === 1 && <AdmitScene />}
      {step === 2 && <NotFailureScene />}
      {step === 3 && <RenameScene1 />}
      {step === 4 && <RenameScene2 />}
      {step === 5 && <ClosingScene />}
    </div>
  );
}

/* ── Step 0: 焦虑画面 — 三个你可能 ── */
function AnxietyScene() {
  const anxieties = [
    "读了一堆AI焦虑的文章",
    "转发过\u201cAI正在摧毁XX行业\u201d",
    "深夜失眠时想过——我的工作还有几年",
  ];

  return (
    <div className="pb-anxiety">
      <div className="pb-anxiety-label">先停一下。</div>
      <div className="pb-anxiety-list">
        {anxieties.map((a, i) => (
          <div
            key={a}
            className="pb-anxiety-card"
            style={{ animationDelay: `${i * 150}ms` }}
          >
            <span className="pb-anxiety-num">{String(i + 1).padStart(2, "0")}</span>
            <p className="pb-anxiety-text">{a}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ── Step 1: 承认被卡住 — 极简hero ── */
function AdmitScene() {
  return (
    <div className="pb-admit">
      <div className="pb-admit-instruction">
        <span className="pb-admit-icon">●</span>
        先停下来。深呼吸。承认一件事：
      </div>
      <h1 className="pb-admit-hero">
        我被卡住了。
      </h1>
      <div className="pb-admit-breath" />
    </div>
  );
}

/* ── Step 2: 被卡住不是失败 — 对比布局 ── */
function NotFailureScene() {
  return (
    <div className="pb-failure">
      <h2 className="pb-failure-hero">
        被卡住<em className="pb-failure-not">不是</em>失败。
      </h2>
      <div className="pb-failure-rule" />
      <div className="pb-failure-split">
        <div className="pb-failure-side pb-failure-side-left">
          <div className="pb-failure-x">✕</div>
          <p className="pb-failure-quote">"管他呢我全盘拥抱AI"</p>
          <span className="pb-failure-verdict">舒服，但不诚实</span>
        </div>
        <div className="pb-failure-mid">
          <span className="pb-failure-you">你</span>
        </div>
        <div className="pb-failure-side pb-failure-side-right">
          <div className="pb-failure-x">✕</div>
          <p className="pb-failure-quote">"我要退回没有AI的时代"</p>
          <span className="pb-failure-verdict">纯粹，但不可能</span>
        </div>
      </div>
    </div>
  );
}

/* ── Step 3: 重命名表 1/2 ── */
function RenameScene1() {
  return (
    <div className="pb-rename">
      <div className="pb-rename-head">
        <span className="pb-rename-tag">重命名表</span>
      </div>
      <div className="pb-rename-table">
        <div className="pb-rename-row pb-rename-row-active">
          <div className="pb-rename-old">
            <span className="pb-rename-label">旧说法</span>
            <p className="pb-rename-text">"我太虚伪了——一边骂AI一边用AI"</p>
          </div>
          <div className="pb-rename-arrow">→</div>
          <div className="pb-rename-new">
            <span className="pb-rename-label">新说法</span>
            <p className="pb-rename-text">"我在两个层级的真实之间——我需要活下去，和我需要活得有意义"</p>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ── Step 4: 重命名表 2/2 — 3条追加 ── */
function RenameScene2() {
  const rows = [
    { old: "我意志力不够——总是忍不住用", new: "我面对的不是一个选择，而是一个被设计成没有选择的系统" },
    { old: "我怎么这么矛盾", new: "阈限期的集体精神状态就是矛盾的。我不是特例——我是常态" },
    { old: "我太慢了——跟不上", new: "我是在人的时间尺度上生活。技术是在机器的尺度上迭代。这两个钟，从来不可能同步" },
  ];

  return (
    <div className="pb-rename">
      <div className="pb-rename-head">
        <span className="pb-rename-tag">重命名表</span>
      </div>
      <div className="pb-rename-table">
        {rows.map((r, i) => (
          <div
            key={i}
            className="pb-rename-row"
            style={{ animationDelay: `${i * 200}ms` }}
          >
            <div className="pb-rename-old">
              <p className="pb-rename-text">"{r.old}"</p>
            </div>
            <div className="pb-rename-arrow">→</div>
            <div className="pb-rename-new">
              <p className="pb-rename-text">"{r.new}"</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ── Step 5: 收束 — 两种真实之间 ── */
function ClosingScene() {
  return (
    <div className="pb-closing">
      <p className="pb-closing-lead">这不是自我欺骗。</p>
      <div className="pb-closing-split">
        <div className="pb-closing-col">
          <span className="pb-closing-key">没放弃生存</span>
          <span className="pb-closing-val">所以你还在用AI</span>
        </div>
        <div className="pb-closing-divider" />
        <div className="pb-closing-col">
          <span className="pb-closing-key">没放弃意义</span>
          <span className="pb-closing-val">所以你还在质疑AI</span>
        </div>
      </div>
      <h2 className="pb-closing-hero">
        你是在两种真实之间<em className="pb-closing-accent">保持清醒</em>。
      </h2>
      <p className="pb-closing-foot">这很累。但这很诚实。</p>
    </div>
  );
}
