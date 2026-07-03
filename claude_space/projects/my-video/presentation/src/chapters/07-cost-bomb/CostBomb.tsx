import type { ChapterStepProps } from "../../registry/types";
import "./CostBomb.css";

export default function CostBomb({ step }: ChapterStepProps) {
  return (
    <div className="cb-scene">
      {/* Step 0: Red warning banner */}
      {step === 0 && (
        <div className="cb-center cb-step0">
          <svg className="cb-bill-icon" viewBox="0 0 80 80" width="80" height="80">
            <rect x="8" y="6" width="64" height="68" rx="0" className="cb-bill-rect" />
            <line x1="22" y1="26" x2="58" y2="26" className="cb-bill-line" />
            <line x1="22" y1="38" x2="52" y2="38" className="cb-bill-line" />
            <line x1="22" y1="50" x2="48" y2="50" className="cb-bill-line" />
            <circle cx="60" cy="60" r="14" className="cb-bill-coin" />
            <text x="60" y="66" textAnchor="middle" className="cb-bill-coin-text">$</text>
          </svg>
          <div className="cb-warning-banner">
            <span className="cb-warning-label">被忽略的炸弹</span>
          </div>
          <p className="cb-0-sub cb-rise-in-delay">AI 的成本正在失控</p>
        </div>
      )}

      {/* Step 1: Microsoft cancellation notice */}
      {step === 1 && (
        <div className="cb-center">
          <div className="cb-microsoft-logo cb-fade-in">Microsoft</div>
          <div className="cb-notice-card cb-rise-in">
            <div className="cb-notice-header">内部通知 · 2026 年 5 月中旬</div>
            <div className="cb-notice-body">取消大部分内部 Claude Code 许可</div>
            <div className="cb-notice-rule" />
            <div className="cb-notice-reason">token 计费模式让大规模部署成本不可持续</div>
          </div>
        </div>
      )}

      {/* Step 2: Uber data card */}
      {step === 2 && (
        <div className="cb-center">
          <div className="cb-uber-card cb-rise-in">
            <div className="cb-uber-header">Uber</div>
            <div className="cb-uber-stat">5,000 工程师</div>
            <div className="cb-uber-op">×</div>
            <div className="cb-uber-stat">4 个月</div>
            <div className="cb-uber-op">=</div>
            <div className="cb-uber-burn">全年预算烧光</div>
            <div className="cb-uber-rule" />
            <div className="cb-uber-per-person cb-fade-in-slow">
              <span className="cb-uber-dollar">$500</span>
              <span className="cb-uber-range"> – </span>
              <span className="cb-uber-dollar">$2,000</span>
              <span className="cb-uber-unit"> /人/月</span>
            </div>
          </div>
        </div>
      )}

      {/* Step 3: Two data panels side by side */}
      {step === 3 && (
        <div className="cb-center">
          <div className="cb-panels-row">
            <div className="cb-panel cb-panel-left cb-slide-left">
              <div className="cb-panel-num">85%</div>
              <div className="cb-panel-title">企业 AI 成本</div>
              <div className="cb-panel-stat">超预算 10% 以上</div>
            </div>
            <div className="cb-panel cb-panel-right cb-slide-right">
              <div className="cb-panel-num">84%</div>
              <div className="cb-panel-title">毛利率</div>
              <div className="cb-panel-stat">降 6 个百分点以上</div>
            </div>
          </div>
        </div>
      )}

      {/* Step 4: tokenmaxxing + FT source */}
      {step === 4 && (
        <div className="cb-center">
          <div className="cb-tokenmaxxing cb-rise-in">tokenmaxxing</div>
          <div className="cb-ft-source cb-fade-in-delay">
            <span className="cb-ft-label">Financial Times</span>
            <span className="cb-ft-dot"> · </span>
            <span className="cb-ft-desc">记录了这一现象</span>
          </div>
        </div>
      )}

      {/* Step 5: Amazon KPI dashboard */}
      {step === 5 && (
        <div className="cb-center">
          <div className="cb-amazon-card cb-rise-in">
            <div className="cb-amazon-header">Amazon · AI Usage Dashboard</div>
            <div className="cb-amazon-kpi-row">
              <svg className="cb-gauge-svg" viewBox="0 0 180 120" width="180" height="120">
                <path d="M40,100 A70,70 0 0,1 140,100" className="cb-gauge-track" />
                <path d="M40,100 A70,70 0 0,1 140,100" className="cb-gauge-fill" strokeDasharray="180" strokeDashoffset="36" />
                <text x="90" y="68" textAnchor="middle" className="cb-gauge-num">80%</text>
                <text x="90" y="92" textAnchor="middle" className="cb-gauge-label">开发者每周用 AI</text>
              </svg>
            </div>
            <div className="cb-leaderboard">
              <div className="cb-leaderboard-title">Token 消耗排行榜</div>
              <div className="cb-leaderboard-row cb-lb-row-1">
                <span className="cb-lb-rank">1</span>
                <span className="cb-lb-name">Zhang Wei</span>
                <span className="cb-lb-tokens">1.2M tokens</span>
                <span className="cb-lb-arrow cb-arrow-up">↑</span>
              </div>
              <div className="cb-leaderboard-row cb-lb-row-2">
                <span className="cb-lb-rank">2</span>
                <span className="cb-lb-name">Sarah Chen</span>
                <span className="cb-lb-tokens">980K tokens</span>
                <span className="cb-lb-arrow cb-arrow-up">↑</span>
              </div>
              <div className="cb-leaderboard-row cb-lb-row-3">
                <span className="cb-lb-rank">3</span>
                <span className="cb-lb-name">Mike Liu</span>
                <span className="cb-lb-tokens">840K tokens</span>
                <span className="cb-lb-arrow cb-arrow-up">↑</span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Step 6: Anonymous quote card */}
      {step === 6 && (
        <div className="cb-center">
          <div className="cb-quote-card cb-rise-in">
            <svg className="cb-quote-mark" viewBox="0 0 60 50" width="60" height="50">
              <text x="0" y="50" className="cb-quote-glyph">"</text>
            </svg>
            <div className="cb-quote-text">
              用 MeshClaw 分析我的项目经理来烧 token
            </div>
            <div className="cb-quote-rule" />
            <div className="cb-quote-source">匿名员工 · 内部论坛</div>
          </div>
        </div>
      )}

      {/* Step 7: Jensen Huang quote */}
      {step === 7 && (
        <div className="cb-center">
          <div className="cb-jensen-card cb-rise-in">
            <div className="cb-jensen-portrait">Jensen Huang</div>
            <div className="cb-jensen-title">NVIDIA CEO</div>
            <div className="cb-jensen-quote">
              如果一个年薪 50 万的工程师不烧掉至少 25 万的 token
            </div>
            <div className="cb-jensen-punch cb-accent-text">
              我会非常担忧
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
