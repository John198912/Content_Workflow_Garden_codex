import type { ChapterStepProps } from "../../registry/types";
import "./LayoffReality.css";

export default function LayoffReality({ step }: ChapterStepProps) {
  return (
    <div className="lr-scene">
      {step === 0 && (
        <div className="lr-split">
          <div className="lr-half lr-half-light lr-slide-left">
            <p className="lr-half-title">对外</p>
            <p className="lr-half-big">增强叙事</p>
            <p className="lr-half-sub">"AI 增强人"</p>
          </div>
          <div className="lr-half lr-half-dark lr-slide-right">
            <p className="lr-half-title">对内</p>
            <p className="lr-half-big lr-accent">裁员数据</p>
            <p className="lr-half-sub">预算表上是缩编</p>
          </div>
        </div>
      )}

      {step === 1 && (
        <div className="lr-center">
          <div className="lr-company-card lr-rise-in">
            <p className="lr-company-name">Groupon</p>
            <div className="lr-company-stats">
              <span className="lr-stat-num lr-accent">400 人</span>
              <span className="lr-stat-pct">23%</span>
            </div>
            <p className="lr-company-reason">重建为 AI-native 公司</p>
            <p className="lr-company-code">Project Foundry</p>
          </div>
        </div>
      )}

      {step === 2 && (
        <div className="lr-center">
          <div className="lr-company-card lr-rise-in">
            <p className="lr-company-name">Wix</p>
            <div className="lr-company-stats">
              <span className="lr-stat-num lr-accent">1,000 人</span>
              <span className="lr-stat-pct">20%</span>
            </div>
            <p className="lr-company-reason">AI 能力快速演进</p>
            <p className="lr-company-reason-sub">以色列谢克尔升值</p>
          </div>
        </div>
      )}

      {step === 3 && (
        <div className="lr-center">
          <div className="lr-total-box lr-rise-in">
            <p className="lr-total-label">科技行业整体 · 2026 年 5 月</p>
            <p className="lr-total-num lr-accent">115,000+</p>
            <p className="lr-total-sub">全年技术裁员人数</p>
            <div className="lr-compare">
              <span className="lr-compare-label">逼近 2025 全年：</span>
              <span className="lr-compare-num">124,000</span>
            </div>
          </div>
          <div className="lr-logos lr-fade-in-delay">
            <span className="lr-logo-tag">Meta</span>
            <span className="lr-logo-tag">Amazon</span>
            <span className="lr-logo-tag">Snap</span>
          </div>
          <p className="lr-logos-caption">均将 AI 列为裁员驱动因素</p>
        </div>
      )}

      {step === 4 && (
        <div className="lr-center">
          <div className="lr-correction lr-rise-in">
            <span className="lr-correction-badge">校正</span>
            <p className="lr-correction-company">SentinelOne</p>
            <p className="lr-correction-detail">裁员约 8%</p>
            <p className="lr-correction-reason">主因：增长放缓 + 竞争压力</p>
            <p className="lr-correction-note">≠ AI 替代人力</p>
          </div>
          <p className="lr-honest lr-fade-in-delay">给你看真相，就不能挑着看</p>
        </div>
      )}

      {step === 5 && (
        <div className="lr-center">
          <div className="lr-report-header lr-rise-in">
            <p className="lr-report-source">Mercer · 2026 全球人才趋势</p>
            <p className="lr-report-n">n = 825</p>
            <p className="lr-report-n-label">C 级高管</p>
          </div>
        </div>
      )}

      {/* Step 6: 99% and 98% — narration covers these two only */}
      {step === 6 && (
        <div className="lr-center">
          <div className="lr-three-pct lr-rise-in">
            <div className="lr-pct-item">
              <span className="lr-pct-num lr-accent">99%</span>
              <span className="lr-pct-label">预期 AI 带来裁员</span>
            </div>
            <div className="lr-pct-item">
              <span className="lr-pct-num">98%</span>
              <span className="lr-pct-label">规划 AI 组织重构</span>
            </div>
          </div>
        </div>
      )}

      {/* Step 7: 32% — narration emphasizes the gap */}
      {step === 7 && (
        <div className="lr-center">
          <div className="lr-pct-standalone lr-rise-in">
            <span className="lr-pct-num-big lr-accent">32%</span>
            <span className="lr-pct-label-big">相信团队能玩转人机协作</span>
          </div>
        </div>
      )}

      {/* Step 8: Wellbeing decline — narration covers 66%→44% */}
      {step === 8 && (
        <div className="lr-center">
          <div className="lr-wellbeing lr-rise-in">
            <p className="lr-wb-label">员工"状态良好"比例</p>
            <div className="lr-wb-bars">
              <div className="lr-wb-bar-group">
                <div className="lr-wb-bar lr-wb-bar-66" />
                <span className="lr-wb-year">2024</span>
                <span className="lr-wb-pct">66%</span>
              </div>
              <span className="lr-wb-arrow">→</span>
              <div className="lr-wb-bar-group lr-wb-dim">
                <div className="lr-wb-bar lr-wb-bar-44" />
                <span className="lr-wb-year">2026</span>
                <span className="lr-wb-pct lr-accent">44%</span>
              </div>
            </div>
          </div>
        </div>
      )}

      {step === 9 && (
        <div className="lr-center">
          <p className="lr-punch lr-rise-in">老板们嘴上谈增强</p>
          <p className="lr-punch-accent lr-accent lr-rise-in-delay">
            预算表上写的是缩编
          </p>
        </div>
      )}
    </div>
  );
}
