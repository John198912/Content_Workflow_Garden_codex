import { MaskReveal } from "../../components/MaskReveal";
import type { ChapterStepProps } from "../../registry/types";
import "./RhetoricVsReality.css";

export default function RhetoricVsRealityChapter({ step }: ChapterStepProps) {
  if (step === 0) {
    return (
      <div className="rv-scene scene-pad rv-center">
        <MaskReveal show duration={800}><div className="rv-split-label">嘴上说"增强"</div></MaskReveal>
        <MaskReveal show delay={600} duration={800}><div className="rv-split-vs">VS</div></MaskReveal>
        <MaskReveal show delay={1200} duration={800}><div className="rv-split-label rv-accent-label">手上做"缩编"</div></MaskReveal>
        <MaskReveal show delay={1800} duration={600}>
          <div className="rv-thesis">AI公司对外的语言在变温和。但企业客户的算盘一点没变软。</div>
        </MaskReveal>
      </div>
    );
  }
  if (step === 1) {
    return (
      <div className="rv-scene scene-pad rv-center">
        <div className="rv-card">
          <MaskReveal show duration={600}><div className="rv-card-name">Groupon</div></MaskReveal>
          <div className="rv-card-rule rule" />
          <MaskReveal show delay={400} duration={700}>
            <div className="rv-card-nums">
              <span className="hero-num rv-big">400</span><span className="rv-unit">人</span>
            </div>
          </MaskReveal>
          <MaskReveal show delay={900} duration={600}><div className="rv-card-pct">约占全球员工的 <span className="rv-accent">23%</span></div></MaskReveal>
          <MaskReveal show delay={1300} duration={600}><div className="rv-card-reason">重建为 "AI-native 公司"</div></MaskReveal>
          <MaskReveal show delay={1700} duration={500}><div className="rv-card-tag">PROJECT FOUNDRY</div></MaskReveal>
        </div>
      </div>
    );
  }
  if (step === 2) {
    return (
      <div className="rv-scene scene-pad rv-center">
        <div className="rv-card">
          <MaskReveal show duration={600}><div className="rv-card-name">Wix</div></MaskReveal>
          <div className="rv-card-rule rule" />
          <MaskReveal show delay={400} duration={700}>
            <div className="rv-card-nums">
              <span className="hero-num rv-big">1000</span><span className="rv-unit">人</span>
            </div>
          </MaskReveal>
          <MaskReveal show delay={900} duration={600}><div className="rv-card-pct">约占员工 <span className="rv-accent">20%</span> · 史上最大规模</div></MaskReveal>
          <MaskReveal show delay={1300} duration={600}>
            <div className="rv-card-reason">CEO 双重理由：<br />"AI 能力快速演进" + 谢克尔升值</div>
          </MaskReveal>
        </div>
      </div>
    );
  }
  if (step === 3) {
    return (
      <div className="rv-scene scene-pad rv-center">
        <div className="rv-industry-wrap">
          <MaskReveal show duration={600}><div className="rv-industry-label">科技行业整体 · 截至 2026 年 5 月</div></MaskReveal>
          <MaskReveal show delay={400} duration={900}>
            <div className="rv-industry-num">
              全年技术裁员已超 <span className="hero-num rv-industry-big">11.5 万</span> 人
            </div>
          </MaskReveal>
          <MaskReveal show delay={1000} duration={700}>
            <div className="rv-industry-compare">逼近 2025 年全年的 <span className="rv-accent">12.4 万</span></div>
          </MaskReveal>
          <div className="rv-industry-rule rule" />
          <MaskReveal show delay={1500} duration={600}>
            <div className="rv-industry-firms">Meta · 亚马逊 · Snap · 都把 AI 列为驱动因素之一</div>
          </MaskReveal>
        </div>
      </div>
    );
  }
  if (step === 4) {
    return (
      <div className="rv-scene scene-pad rv-center">
        <div className="rv-correction-wrap">
          <MaskReveal show duration={600}><div className="rv-correction-label">诚实校正</div></MaskReveal>
          <MaskReveal show delay={400} duration={800}>
            <div className="rv-correction-card">
              <div className="rv-correction-name">SentinelOne</div>
              <div className="rv-correction-pct">裁员约 <span className="rv-accent">8%</span></div>
            </div>
          </MaskReveal>
          <MaskReveal show delay={1000} duration={700}>
            <div className="rv-correction-reason">主因：增长放缓 + Palo Alto / CrowdStrike 挤压</div>
          </MaskReveal>
          <MaskReveal show delay={1500} duration={600}>
            <div className="rv-correction-not">不是 AI 增效替代人</div>
          </MaskReveal>
          <MaskReveal show delay={2000} duration={500}>
            <div className="rv-correction-motto">给你看真相，就不能挑着看</div>
          </MaskReveal>
        </div>
      </div>
    );
  }
  if (step === 5) {
    return (
      <div className="rv-scene scene-pad rv-center">
        <div className="rv-mercer-wrap">
          <MaskReveal show duration={600}><div className="rv-mercer-label">Mercer · 2026 全球人才趋势 · 825 位 C 级高管</div></MaskReveal>
          <div className="rv-mercer-stats">
            <MaskReveal show delay={400} duration={700}>
              <div className="rv-mercer-stat"><span className="hero-num rv-mercer-num">99%</span><span className="rv-mercer-desc">预期 AI 会带来裁员</span></div>
            </MaskReveal>
            <MaskReveal show delay={900} duration={700}>
              <div className="rv-mercer-stat"><span className="hero-num rv-mercer-num">98%</span><span className="rv-mercer-desc">正在规划 AI 组织重构</span></div>
            </MaskReveal>
            <MaskReveal show delay={1400} duration={700}>
              <div className="rv-mercer-stat rv-mercer-low"><span className="hero-num rv-mercer-num">32%</span><span className="rv-mercer-desc">相信团队能玩转人机协作</span></div>
            </MaskReveal>
          </div>
        </div>
      </div>
    );
  }
  /* Step 6 — Employee wellbeing + conclusion */
  return (
    <div className="rv-scene scene-pad rv-center">
      <div className="rv-close-wrap">
        <MaskReveal show duration={700}>
          <div className="rv-wellbeing">
            员工"状态良好"比例
            <br /><span className="hero-num rv-wb-from">66%</span>
            <span className="rv-wb-arrow">→</span>
            <span className="hero-num rv-wb-to">44%</span>
          </div>
        </MaskReveal>
        <div className="rv-close-rule rule" />
        <MaskReveal show delay={900} duration={800}>
          <div className="rv-close-verdict">
            老板们嘴上谈增强
            <br />预算表上写的是<span className="rv-accent">缩编</span>
            <br />员工们心里明白。状态在崩盘。
          </div>
        </MaskReveal>
      </div>
    </div>
  );
}
