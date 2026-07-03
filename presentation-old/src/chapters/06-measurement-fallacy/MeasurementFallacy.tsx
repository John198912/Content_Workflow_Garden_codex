import { MaskReveal } from "../../components/MaskReveal";
import type { ChapterStepProps } from "../../registry/types";
import "./MeasurementFallacy.css";

export default function MeasurementFallacyChapter({ step }: ChapterStepProps) {
  if (step === 0) {
    return (
      <div className="mf-scene scene-pad mf-center">
        <MaskReveal show duration={700}><div className="mf-pre">5 月 24 日 · 前 a16z 合伙人</div></MaskReveal>
        <MaskReveal show delay={400} duration={800}><div className="mf-name">Benedict Evans</div></MaskReveal>
        <MaskReveal show delay={900} duration={600}><div className="mf-hint">原话太狠，直接念</div></MaskReveal>
      </div>
    );
  }
  if (step === 1) {
    return (
      <div className="mf-scene scene-pad mf-center">
        <MaskReveal show duration={1000}>
          <blockquote className="mf-bs-quote">"efforts to score job exposure to AI are almost entirely <span className="mf-accent">bullshit</span>."</blockquote>
        </MaskReveal>
        <MaskReveal show delay={1200} duration={800}>
          <div className="mf-bs-trans">那些给 AI 就业冲击打分的努力，几乎全是扯淡。</div>
        </MaskReveal>
      </div>
    );
  }
  if (step === 2) {
    return (
      <div className="mf-scene scene-pad mf-center">
        <div className="mf-tests-wrap">
          <MaskReveal show duration={600}><div className="mf-tests-label">三个测试</div></MaskReveal>
          <MaskReveal show delay={400} duration={700}>
            <div className="mf-test"><span className="hero-num mf-test-num">01</span><span className="mf-test-name">报纸测试</span><span className="mf-test-q">能预测互联网摧毁新闻业吗？</span></div>
          </MaskReveal>
          <MaskReveal show delay={900} duration={700}>
            <div className="mf-test"><span className="hero-num mf-test-num">02</span><span className="mf-test-name">Uber 测试</span><span className="mf-test-q">1995 年的分析能预测出租车被颠覆吗？</span></div>
          </MaskReveal>
          <MaskReveal show delay={1400} duration={700}>
            <div className="mf-test"><span className="hero-num mf-test-num">03</span><span className="mf-test-name">CPA 测试</span><span className="mf-test-q">一个世纪自动化，为什么 CPA 反而更多了？</span></div>
          </MaskReveal>
        </div>
      </div>
    );
  }
  if (step === 3) {
    return (
      <div className="mf-scene scene-pad mf-center">
        <div className="mf-yale-wrap">
          <MaskReveal show duration={700}><div className="mf-yale-pre">耶鲁预算实验室的发现</div></MaskReveal>
          <MaskReveal show delay={500} duration={800}>
            <div className="mf-yale-finding">自 ChatGPT 2022 年底上线以来<br />AI 高暴露岗位的职业构成和失业时长</div>
          </MaskReveal>
          <MaskReveal show delay={1100} duration={800}>
            <div className="mf-yale-result"><span className="mf-accent">没有出现统计上的显著变化</span></div>
          </MaskReveal>
        </div>
      </div>
    );
  }
  if (step === 4) {
    return (
      <div className="mf-scene scene-pad mf-center">
        <div className="mf-reframe-wrap">
          <MaskReveal show duration={700}><div className="mf-reframe-pre">停下来想一想</div></MaskReveal>
          <MaskReveal show delay={500} duration={1000}>
            <h2 className="mf-reframe-q">"AI 会不会替代工作"</h2>
          </MaskReveal>
          <MaskReveal show delay={1200} duration={800}>
            <div className="mf-reframe-a">这个问题，本身可能就<span className="mf-accent">问错了</span></div>
          </MaskReveal>
          <MaskReveal show delay={1800} duration={700}>
            <div className="mf-reframe-real">它改变的不是一个岗位<br />而是岗位所在的<span className="mf-accent">整个系统</span></div>
          </MaskReveal>
        </div>
      </div>
    );
  }
  return (
    <div className="mf-scene scene-pad mf-center">
      <div className="mf-system-wrap">
        <MaskReveal show duration={700}>
          <div className="mf-system-item">流水线没有只替代一个工人<br />它重构了整个工业</div>
        </MaskReveal>
        <div className="mf-system-rule rule" />
        <MaskReveal show delay={700} duration={800}>
          <div className="mf-system-item mf-system-llm">大语言模型也一样——<br />只是它第一次伸进了<span className="mf-accent">写作、代码、分析、设计</span><br />这些白领自以为安全的房间</div>
        </MaskReveal>
      </div>
    </div>
  );
}
