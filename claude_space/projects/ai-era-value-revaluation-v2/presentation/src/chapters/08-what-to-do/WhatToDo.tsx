import { MaskReveal } from "../../components/MaskReveal";
import type { ChapterStepProps } from "../../registry/types";
import "./WhatToDo.css";

export default function WhatToDo({ step }: ChapterStepProps) {
  /* Step 0 — title + Marcus/Lily */
  if (step === 0) {
    return (
      <div className="wd-scene">
        <header className="wd-masthead">
          <span className="wd-kicker">TONIGHT</span>
        </header>
        <hr className="rule" />
        <div className="wd-hero">
          <h1 className="wd-hero-h">
            <MaskReveal show duration={900}>
              <span>今晚可以做的事</span>
            </MaskReveal>
          </h1>
          <div className="wd-two-readers">
            <div className="wd-reader">
              <span className="wd-reader-avatar">M</span>
              <span className="wd-reader-name">Marcus</span>
              <span className="wd-reader-desc">五年以上经验 · 在想"我的经验还值钱吗？"</span>
            </div>
            <div className="wd-reader">
              <span className="wd-reader-avatar">L</span>
              <span className="wd-reader-name">Lily</span>
              <span className="wd-reader-desc">刚起步两三年 · 焦虑"该学编程还是深耕领域？"</span>
            </div>
          </div>
          <p className="wd-note wd-center-text">以下练习对你们都适用。区别不在答案，在答案不一样。</p>
        </div>
      </div>
    );
  }

  /* Step 1 — blank paper */
  if (step === 1) {
    return (
      <div className="wd-scene wd-center">
        <div className="wd-paper">
          <span className="wd-paper-cue">拿出一张纸。真的纸，或空白文档。</span>
          <div className="wd-three-lines">
            <div className="wd-line wd-line-blank">① ________________________________</div>
            <div className="wd-line wd-line-blank">② ________________________________</div>
            <div className="wd-line wd-line-blank">③ ________________________________</div>
          </div>
        </div>
      </div>
    );
  }

  /* Step 2 — line 1 fills in */
  if (step === 2) {
    return (
      <div className="wd-scene wd-center">
        <div className="wd-paper">
          <span className="wd-paper-cue">写三行字</span>
          <div className="wd-three-lines">
            <div className="wd-line wd-line-filled">
              <span className="wd-line-num">①</span>
              <span className="wd-line-main">什么场景，AI给不了满意答案——但我知道？</span>
              <span className="wd-line-example">不是"擅长市场营销"。是具体的：团队投哪个渠道，AI给ROI公式，你能感觉到这个渠道气质跟品牌不对。</span>
            </div>
            <div className="wd-line wd-line-blank">② ________________________________</div>
            <div className="wd-line wd-line-blank">③ ________________________________</div>
          </div>
        </div>
      </div>
    );
  }

  /* Step 3 — line 2 fills in */
  if (step === 3) {
    return (
      <div className="wd-scene wd-center">
        <div className="wd-paper">
          <div className="wd-three-lines">
            <div className="wd-line wd-line-filled wd-dim">
              <span className="wd-line-num">①</span>
              <span className="wd-line-main">什么场景，AI给不了满意答案</span>
            </div>
            <div className="wd-line wd-line-filled">
              <span className="wd-line-num">②</span>
              <span className="wd-line-main">交给AI的事占真正有杠杆的部分多少？</span>
              <div className="wd-slider">
                <div className="wd-slider-track">
                  <div className="wd-slider-fill" style={{ width: "40%" }} />
                  <div className="wd-slider-thumb" style={{ left: "40%" }}>40%</div>
                </div>
                <div className="wd-slider-range">
                  <span>10%</span><span>100%</span>
                </div>
              </div>
              <span className="wd-line-example">不是"用过什么"——是"把什么交出去了"。省下的时间够做几件只有你能做的事？</span>
            </div>
            <div className="wd-line wd-line-blank">③ ________________________________</div>
          </div>
        </div>
      </div>
    );
  }

  /* Step 4 — line 3 fills in */
  if (step === 4) {
    return (
      <div className="wd-scene wd-center">
        <div className="wd-paper">
          <div className="wd-three-lines">
            <div className="wd-line wd-line-filled wd-dim">
              <span className="wd-line-num">①②</span>
            </div>
            <div className="wd-line wd-line-filled">
              <span className="wd-line-num">③</span>
              <span className="wd-line-main">在积累信息，还是在积累判断？</span>
              <div className="wd-two-cycles">
                <div className="wd-cycle-mini wd-cycle-info">
                  <span className="wd-cycle-mini-label">信息循环</span>
                  <span className="wd-cycle-mini-flow">问AI→拿答案→用掉</span>
                  <span className="wd-cycle-mini-tag">AI比你快</span>
                </div>
                <div className="wd-cycle-mini wd-cycle-judge">
                  <span className="wd-cycle-mini-label">判断循环</span>
                  <span className="wd-cycle-mini-flow">先判断→对照AI→看差距→修模型</span>
                  <span className="wd-cycle-mini-tag">差距=生长证据</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  /* Step 5 — revisit */
  if (step === 5) {
    return (
      <div className="wd-scene wd-center">
        <div className="wd-revisit">
          <h2 className="wd-revisit-h">
            <MaskReveal show duration={1000}>
              <span>三行字不需要一次写完</span>
            </MaskReveal>
          </h2>
          <p className="wd-revisit-sub">
            事实上你也写不完。<br />
            AI在变，你对自己判断力的认知也在变。<br />
            隔几周拿出来重看。<br />
            答案变了，就是你在变了。
          </p>
        </div>
      </div>
    );
  }

  /* Step 6 — the warning returns */
  if (step === 6) {
    return (
      <div className="wd-scene wd-warn-scene">
        <div className="wd-warn-block">
          <div className="wd-warn-stripe" />
          <h2 className="wd-warn-h">
            <MaskReveal show duration={1400}>
              <span className="wd-accent">"如果专业知识的回报开始下降…"</span>
            </MaskReveal>
          </h2>
          <p className="wd-warn-sub">
            Anthropic论文引文回环。<br />
            前沿实验室确实在朝这方向努力。<br />
            "递归自我改进"——AI系统改进AI系统，循环往复。
          </p>
        </div>
      </div>
    );
  }

  /* Step 7 — unknown */
  if (step === 7) {
    return (
      <div className="wd-scene wd-center">
        <div className="wd-unknown">
          <h2 className="wd-unknown-h">
            <MaskReveal show duration={900}>
              <span>不知道那一天什么时候来</span>
            </MaskReveal>
          </h2>
          <p className="wd-unknown-sub">
            也许很久。也许很快。<br />
            也许在某些狭窄领域已经部分发生了。
          </p>
        </div>
      </div>
    );
  }

  /* Step 8 — the core truth */
  if (step === 8) {
    return (
      <div className="wd-scene wd-center">
        <div className="wd-core-truth">
          <h1 className="wd-core-h">
            <MaskReveal show duration={1200}>
              <span>你此刻积累的判断力</span>
            </MaskReveal>
          </h1>
          <h1 className="wd-core-h">
            <MaskReveal show delay={500} duration={1200}>
              <span className="wd-accent">比你以为的更值钱</span>
            </MaskReveal>
          </h1>
          <hr className="rule" />
          <p className="wd-core-sub">
            不是因为有不可破解的技术壁垒。<br />
            而是因为它长在真实的人、真实世界、<br />
            流汗踩坑做错决定里。
          </p>
        </div>
      </div>
    );
  }

  /* Step 9 — three words + quote */
  if (step === 9) {
    return (
      <div className="wd-scene wd-center">
        <div className="wd-closing">
          <div className="wd-three-words">
            <span className="wd-big-word">视角</span>
            <span className="wd-word-divider">·</span>
            <span className="wd-big-word">判断力</span>
            <span className="wd-word-divider">·</span>
            <span className="wd-big-word wd-accent">品味</span>
          </div>
          <hr className="rule" />
          <div className="wd-ferriss-quote">
            <p className="wd-fq-text">
              "信息市场在坍塌进聊天框。<br />
              但转型市场——<br />
              变得越小、越怪、越有趣。"
            </p>
            <span className="wd-fq-attr">— Tim Ferriss</span>
          </div>
        </div>
      </div>
    );
  }

  /* Step 10 — the final message */
  return (
    <div className="wd-scene wd-final-scene">
      <div className="wd-final-block">
        <h1 className="wd-final-h">
          <MaskReveal show duration={1200}>
            <span>AI是最强的杠杆</span>
          </MaskReveal>
        </h1>
        <h1 className="wd-final-h">
          <MaskReveal show delay={600} duration={1400}>
            <span>但杠杆不知道往哪撬</span>
          </MaskReveal>
        </h1>
        <div className="wd-final-pause">
          <span className="wd-dot-big" />
        </div>
        <h1 className="wd-final-answer">
          <MaskReveal show delay={1800} duration={1200}>
            <span>你知道</span>
          </MaskReveal>
        </h1>
      </div>
    </div>
  );
}
