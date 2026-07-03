import "./ChineseWisdom.css";

export default function ChineseWisdom({ step }: { step: number }) {
  return (
    <div className="cw-stage">
      {step === 0 && <TransitionScene />}
      {step === 1 && <ZhuangziStoryScene />}
      {step === 2 && <JixinScene />}
      {step === 3 && <SolutionScene />}
      {step === 4 && <WangYangmingScene />}
      {step === 5 && <SoberScene />}
      {step === 6 && <FinalQuestionScene />}
    </div>
  );
}

function TransitionScene() {
  return (
    <div className="cw-trans">
      <p className="cw-trans-text">回到中国自己的思想资源</p>
      <div className="cw-trans-rule" />
    </div>
  );
}

function ZhuangziStoryScene() {
  return (
    <div className="cw-story">
      <div className="cw-story-source">
        <span className="cw-story-tag">庄子 · 天地篇</span>
        <span className="cw-story-time">约公元前300年</span>
      </div>
      <div className="cw-story-body">
        <p className="cw-story-narr">子贡过汉水，见老人用瓦罐浇水。</p>
        <p className="cw-story-narr">"你怎么不用桔槔？"</p>
        <div className="cw-story-quote">
          <p className="cw-quote-text">"有机事者必有机心。"</p>
        </div>
      </div>
    </div>
  );
}

function JixinScene() {
  return (
    <div className="cw-jixin">
      <h2 className="cw-jixin-hero">
        工具改变的不只是效率<br />
        <em className="cw-accent">——还有使用者的心。</em>
      </h2>
      <p className="cw-jixin-sub">庄子 · 2300年前</p>
    </div>
  );
}

function SolutionScene() {
  const steps = ["知道工具在改变什么", "知道你在放弃什么", "知道那个放弃是不是你主动选择的"];
  return (
    <div className="cw-solution">
      <p className="cw-solution-lead">庄子的解法：保持心的清醒</p>
      <div className="cw-solution-list">
        {steps.map((s, i) => (
          <div key={i} className="cw-solution-item" style={{ animationDelay: `${i * 160}ms` }}>
            <span className="cw-solution-num">{String(i + 1).padStart(2, "0")}</span>
            <span className="cw-solution-text">{s}</span>
          </div>
        ))}
      </div>
      <p className="cw-solution-eq">= "有意识地使用AI"</p>
    </div>
  );
}

function WangYangmingScene() {
  return (
    <div className="cw-wym">
      <div className="cw-wym-head">
        <span className="cw-story-tag">王阳明</span>
        <h3 className="cw-wym-title">知行合一</h3>
      </div>
      <div className="cw-wym-split">
        <div className="cw-wym-col">
          <span className="cw-wym-label">真正的"知"</span>
          <span className="cw-wym-val">必然包含"行"</span>
        </div>
        <div className="cw-wym-eq">=</div>
        <div className="cw-wym-col">
          <span className="cw-wym-label">用AI时知道自己在用</span>
          <span className="cw-wym-val">这就是知行合一</span>
        </div>
      </div>
    </div>
  );
}

function SoberScene() {
  return (
    <div className="cw-sober">
      <span className="cw-sober-watermark">中</span>
      <blockquote className="cw-sober-quote">
        不是不用，<br /><em className="cw-accent">是清醒地用。</em>
      </blockquote>
    </div>
  );
}

function FinalQuestionScene() {
  return (
    <div className="cw-final">
      <div className="cw-final-path">
        <span className="cw-final-item">庄子 · "机心"的警告</span>
        <span className="cw-final-plus">+</span>
        <span className="cw-final-item">王阳明 · "知行合一"的路径</span>
      </div>
      <div className="cw-final-rule" />
      <h2 className="cw-final-hero">
        我是在用AI，<br />还是<em className="cw-accent">AI在用我</em>？
      </h2>
    </div>
  );
}
