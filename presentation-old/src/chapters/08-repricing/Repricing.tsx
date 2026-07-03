import { MaskReveal } from "../../components/MaskReveal";
import type { ChapterStepProps } from "../../registry/types";
import "./Repricing.css";

export default function RepricingChapter({ step }: ChapterStepProps) {
  if (step === 0) {
    return (
      <div className="rp-scene scene-pad rp-center">
        <MaskReveal show duration={900}><div className="rp-truth-pre">把所有线索收拢</div></MaskReveal>
        <MaskReveal show delay={600} duration={900}><div className="rp-truth-sub">你会发现一个朴素的真相</div></MaskReveal>
      </div>
    );
  }
  if (step === 1) {
    return (
      <div className="rp-scene scene-pad rp-center">
        <MaskReveal show duration={800}><div className="rp-not">不是让岗位消失</div></MaskReveal>
        <MaskReveal show delay={600} duration={1100}>
          <h2 className="rp-yes">是给人力<span className="rp-accent">重新定价</span></h2>
        </MaskReveal>
      </div>
    );
  }
  if (step === 2) {
    return (
      <div className="rp-scene scene-pad rp-center">
        <div className="rp-reprice-list">
          <MaskReveal show duration={700}>
            <div className="rp-reprice-item"><span className="rp-reprice-type">流程执行型工作</span><span className="rp-reprice-action rp-accent">被压价</span></div>
          </MaskReveal>
          <MaskReveal show delay={700} duration={700}>
            <div className="rp-reprice-item"><span className="rp-reprice-type">可标准化的知识工作</span><span className="rp-reprice-action rp-accent">被工具化</span></div>
          </MaskReveal>
        </div>
      </div>
    );
  }
  if (step === 3) {
    return (
      <div className="rp-scene scene-pad rp-center">
        <div className="rp-reprice-list">
          <MaskReveal show duration={700}>
            <div className="rp-reprice-item"><span className="rp-reprice-type">中间层协调工作</span><span className="rp-reprice-action">被 agent 部分接管</span></div>
          </MaskReveal>
          <div className="rp-reprice-rule rule" />
          <MaskReveal show delay={800} duration={800}>
            <div className="rp-reprice-scarce">
              而<span className="rp-accent">定义问题、整合系统、承担责任</span>的能力
              <br />变得空前稀缺
            </div>
          </MaskReveal>
        </div>
      </div>
    );
  }
  if (step === 4) {
    return (
      <div className="rp-scene scene-pad rp-center">
        <div className="rp-hidden-wrap">
          <MaskReveal show duration={800}>
            <div className="rp-hidden-text">岗位名字可能还在<br />但岗位内部的价值结构已经悄悄换了</div>
          </MaskReveal>
          <MaskReveal show delay={1000} duration={800}>
            <div className="rp-hidden-verdict">这比"失业"更隐蔽<br /><span className="rp-accent">也更致命</span></div>
          </MaskReveal>
        </div>
      </div>
    );
  }
  if (step === 5) {
    return (
      <div className="rp-scene scene-pad rp-center">
        <div className="rp-questions-wrap">
          <MaskReveal show duration={600}><div className="rp-q-label">四个问题</div></MaskReveal>
          <MaskReveal show delay={400} duration={700}>
            <div className="rp-q-item"><span className="hero-num rp-q-num">01</span>我的价值，是不是还停在"可被流程化"的环节上？</div>
          </MaskReveal>
          <MaskReveal show delay={1000} duration={700}>
            <div className="rp-q-item"><span className="hero-num rp-q-num">02</span>我能定义问题，还是只会完成任务？</div>
          </MaskReveal>
        </div>
      </div>
    );
  }
  if (step === 6) {
    return (
      <div className="rp-scene scene-pad rp-center">
        <div className="rp-questions-wrap">
          <MaskReveal show duration={700}>
            <div className="rp-q-item"><span className="hero-num rp-q-num">03</span>我能整合工具，还是只把 AI 当个聊天框？</div>
          </MaskReveal>
          <MaskReveal show delay={800} duration={700}>
            <div className="rp-q-item"><span className="hero-num rp-q-num">04</span>我能承担判断和后果，还是只会等指令？</div>
          </MaskReveal>
        </div>
      </div>
    );
  }
  /* Step 7 — Core thesis */
  return (
    <div className="rp-scene scene-pad rp-center">
      <div className="rp-final-wrap">
        <MaskReveal show duration={800}>
          <div className="rp-final-pre">唯一不会因为别人改口而贬值的——</div>
        </MaskReveal>
        <MaskReveal show delay={700} duration={1000}>
          <h2 className="rp-final-word">一个真实、稳定、能持续重构自己价值位置的<span className="rp-accent">你</span></h2>
        </MaskReveal>
        <div className="rp-final-rule rule" />
        <MaskReveal show delay={1500} duration={700}>
          <div className="rp-final-sub">Altman 改口了。Amodei 软化了。但你的人生不该押注在任何人的预言上。</div>
        </MaskReveal>
      </div>
    </div>
  );
}
