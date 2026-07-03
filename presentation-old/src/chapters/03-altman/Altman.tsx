import { MaskReveal } from "../../components/MaskReveal";
import type { ChapterStepProps } from "../../registry/types";
import "./Altman.css";

export default function AltmanChapter({ step }: ChapterStepProps) {
  if (step === 0) {
    return (
      <div className="al-scene scene-pad al-center">
        <MaskReveal show duration={700}><div className="al-pre">我先把原话给你，再一起拆</div></MaskReveal>
        <MaskReveal show delay={500} duration={1000}>
          <blockquote className="al-quote">"I'm delighted to be wrong about this."</blockquote>
        </MaskReveal>
        <MaskReveal show delay={1200} duration={800}>
          <div className="al-trans">我很高兴自己错了。</div>
        </MaskReveal>
        <MaskReveal show delay={1800} duration={500}>
          <div className="al-attr">— Sam Altman · 悉尼 · May 2026</div>
        </MaskReveal>
      </div>
    );
  }
  if (step === 1) {
    return (
      <div className="al-scene scene-pad al-center">
        <div className="al-admit-wrap">
          <MaskReveal show duration={700}><div className="al-admit-label">他承认</div></MaskReveal>
          <MaskReveal show delay={400} duration={900}>
            <div className="al-admit-text">"我以为到现在，初级白领岗位被淘汰的情况，会比实际发生的严重得多。"</div>
          </MaskReveal>
          <div className="al-admit-rule rule" />
          <MaskReveal show delay={1000} duration={900}>
            <div className="al-admit-text">"在更广泛的社会和经济影响上，我的判断相当错误。"</div>
          </MaskReveal>
        </div>
      </div>
    );
  }
  if (step === 2) {
    return (
      <div className="al-scene scene-pad al-center">
        <div className="al-analysis-wrap">
          <MaskReveal show duration={700}><div className="al-analysis-pre">你品品这个措辞</div></MaskReveal>
          <div className="al-compare">
            <MaskReveal show delay={500} duration={700}>
              <div className="al-compare-item al-compare-no">"我分析错了"</div>
            </MaskReveal>
            <MaskReveal show delay={900} duration={500}>
              <div className="al-compare-vs">≠</div>
            </MaskReveal>
            <MaskReveal show delay={1200} duration={700}>
              <div className="al-compare-item al-compare-yes">"我<span className="al-accent">高兴</span>"</div>
            </MaskReveal>
          </div>
          <MaskReveal show delay={1800} duration={800}>
            <div className="al-verdict">这是叙事技巧。不是认错。</div>
          </MaskReveal>
        </div>
      </div>
    );
  }
  if (step === 3) {
    return (
      <div className="al-scene scene-pad al-center">
        <div className="al-contrast-wrap">
          <MaskReveal show duration={700}><div className="al-contrast-pre">要知道，就在 2025 年 6 月</div></MaskReveal>
          <MaskReveal show delay={500} duration={800}>
            <div className="al-contrast-card">
              <div className="al-contrast-date">JUN 2025</div>
              <div className="al-contrast-text">"初级岗位面临即时淘汰风险"</div>
              <div className="al-contrast-sub">断言"大量客服岗位将消失"</div>
            </div>
          </MaskReveal>
          <MaskReveal show delay={1200} duration={500}>
            <div className="al-contrast-same">同一个人</div>
          </MaskReveal>
          <MaskReveal show delay={1600} duration={700}>
            <div className="al-contrast-now">2026 年 5 月："<span className="al-accent">我很高兴自己错了</span>"</div>
          </MaskReveal>
        </div>
      </div>
    );
  }
  if (step === 4) {
    return (
      <div className="al-scene scene-pad al-center">
        <div className="al-slack-wrap">
          <MaskReveal show duration={700}><div className="al-slack-label">他给了一个"人性"的理由</div></MaskReveal>
          <MaskReveal show delay={500} duration={800}>
            <div className="al-slack-story">他说他试过用 AI 替自己回 Slack 和邮件</div>
          </MaskReveal>
          <MaskReveal show delay={1000} duration={700}>
            <div className="al-slack-result">对方一发现是 AI，反应立刻变差</div>
          </MaskReveal>
          <div className="al-slack-rule rule" />
          <MaskReveal show delay={1500} duration={800}>
            <div className="al-slack-trick">
              让"改口"看起来像是<span className="al-accent">个人感悟</span>
              <br />而不是财报需要
            </div>
          </MaskReveal>
        </div>
      </div>
    );
  }
  /* Step 5 — 叙事管理 reveal */
  return (
    <div className="al-scene scene-pad al-center">
      <div className="al-nm-wrap">
        <MaskReveal show duration={700}><div className="al-nm-pre">但我给你一个词汇</div></MaskReveal>
        <MaskReveal show delay={500} duration={1200}>
          <h2 className="al-nm-word">叙事管理</h2>
        </MaskReveal>
        <MaskReveal show delay={1000} duration={500}>
          <div className="al-nm-en">Narrative Management</div>
        </MaskReveal>
        <div className="al-nm-rule rule" />
        <MaskReveal show delay={1400} duration={800}>
          <div className="al-nm-explain">
            一个 <span className="hero-num al-nm-num">$9650 亿</span> 的公司
            <br />CEO 在 IPO 前的每一句发言，都经过定价
          </div>
        </MaskReveal>
        <MaskReveal show delay={2100} duration={700}>
          <div className="al-nm-final">Altman 不是突然想通了。他是需要换一个更安全的故事。</div>
        </MaskReveal>
      </div>
    </div>
  );
}
