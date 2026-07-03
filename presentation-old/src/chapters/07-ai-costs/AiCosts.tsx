import { MaskReveal } from "../../components/MaskReveal";
import type { ChapterStepProps } from "../../registry/types";
import "./AiCosts.css";

export default function AiCostsChapter({ step }: ChapterStepProps) {
  if (step === 0) {
    return (
      <div className="ac-scene scene-pad ac-center">
        <MaskReveal show duration={800}><div className="ac-hidden">而有一条线，几乎没人讲</div></MaskReveal>
        <MaskReveal show delay={600} duration={1000}>
          <h2 className="ac-bomb">AI 的成本在失控</h2>
        </MaskReveal>
      </div>
    );
  }
  if (step === 1) {
    return (
      <div className="ac-scene scene-pad ac-center">
        <div className="ac-company-card">
          <MaskReveal show duration={600}><div className="ac-company-name">Microsoft</div></MaskReveal>
          <div className="ac-company-rule rule" />
          <MaskReveal show delay={400} duration={700}><div className="ac-company-date">2026 年 5 月中旬</div></MaskReveal>
          <MaskReveal show delay={800} duration={800}><div className="ac-company-action">取消大部分内部 Claude Code 许可</div></MaskReveal>
          <MaskReveal show delay={1300} duration={600}><div className="ac-company-reason">"token 计费模式让大规模部署<br />成本不可持续"</div></MaskReveal>
        </div>
      </div>
    );
  }
  if (step === 2) {
    return (
      <div className="ac-scene scene-pad ac-center">
        <div className="ac-company-card">
          <MaskReveal show duration={600}><div className="ac-company-name">Uber</div></MaskReveal>
          <div className="ac-company-rule rule" />
          <MaskReveal show delay={400} duration={700}>
            <div className="ac-company-stat">
              <span className="hero-num ac-stat-num">5000</span> 名工程师 · 仅 <span className="ac-accent">4 个月</span>
            </div>
          </MaskReveal>
          <MaskReveal show delay={900} duration={700}><div className="ac-company-action">烧光了 2026 年全年 AI 预算</div></MaskReveal>
          <MaskReveal show delay={1400} duration={600}><div className="ac-company-detail">每名工程师月费 $500-$2000</div></MaskReveal>
        </div>
      </div>
    );
  }
  if (step === 3) {
    return (
      <div className="ac-scene scene-pad ac-center">
        <div className="ac-tokenmaxx-wrap">
          <MaskReveal show duration={600}><div className="ac-tm-label">行业调查</div></MaskReveal>
          <div className="ac-tm-stats">
            <MaskReveal show delay={300} duration={600}>
              <div className="ac-tm-stat"><span className="hero-num ac-tm-num">85%</span><span className="ac-tm-desc">AI 成本超预算 10%+</span></div>
            </MaskReveal>
            <MaskReveal show delay={700} duration={600}>
              <div className="ac-tm-stat"><span className="hero-num ac-tm-num">84%</span><span className="ac-tm-desc">毛利率掉了 6 个百分点+</span></div>
            </MaskReveal>
          </div>
          <div className="ac-tm-rule rule" />
          <MaskReveal show delay={1100} duration={700}><div className="ac-tm-word">"tokenmaxxing"</div></MaskReveal>
          <MaskReveal show delay={1500} duration={600}><div className="ac-tm-story">亚马逊设了"80%+ 开发者每周用 AI"指标<br />员工跑无意义任务来刷数字</div></MaskReveal>
        </div>
      </div>
    );
  }
  if (step === 4) {
    return (
      <div className="ac-scene scene-pad ac-center">
        <div className="ac-jensen-wrap">
          <MaskReveal show duration={600}><div className="ac-jensen-label">黄仁勋</div></MaskReveal>
          <MaskReveal show delay={400} duration={900}>
            <blockquote className="ac-jensen-quote">"如果一个年薪 50 万的工程师<br />不烧掉至少 <span className="hero-num ac-jensen-num">25 万</span> 的 token<br />我会非常担忧"</blockquote>
          </MaskReveal>
          <div className="ac-jensen-rule rule" />
          <MaskReveal show delay={1200} duration={800}>
            <div className="ac-jensen-insight">当"用了多少 AI"变成 KPI<br />组织优化的就是<span className="ac-accent">这个指标</span>——而不是真实产出</div>
          </MaskReveal>
        </div>
      </div>
    );
  }
  /* Step 5 — Two mouths */
  return (
    <div className="ac-scene scene-pad ac-center">
      <div className="ac-twomouths-wrap">
        <MaskReveal show duration={800}>
          <h2 className="ac-twomouths-title">两张嘴</h2>
        </MaskReveal>
        <div className="ac-twomouths-pair">
          <MaskReveal show delay={600} duration={700}>
            <div className="ac-mouth"><span className="hero-num ac-mouth-num">01</span><span className="ac-mouth-text">对外讲故事</span></div>
          </MaskReveal>
          <MaskReveal show delay={1100} duration={700}>
            <div className="ac-mouth"><span className="hero-num ac-mouth-num">02</span><span className="ac-mouth-text">对内做预算</span></div>
          </MaskReveal>
        </div>
      </div>
    </div>
  );
}
