import type { ChapterStepProps } from "../../registry/types";
import "./SystemChange.css";

export default function SystemChange({ step }: ChapterStepProps) {
  return (
    <div className="sc-scene">
      {/* Step 0: Yale data card with flat line chart */}
      {step === 0 && (
        <div className="sc-center">
          <div className="sc-data-card sc-rise-in">
            <p className="sc-source">耶鲁预算实验室</p>
            <div className="sc-line-chart">
              <svg viewBox="0 0 600 200" className="sc-svg">
                <line x1="0" y1="0" x2="600" y2="0" className="sc-grid-line" />
                <line x1="0" y1="100" x2="600" y2="100" className="sc-grid-line sc-grid-mid" />
                <line x1="0" y1="200" x2="600" y2="200" className="sc-grid-line" />
                <polyline points="0,120 200,115 400,125 600,118" className="sc-chart-line" />
                <line x1="300" y1="0" x2="300" y2="200" className="sc-gpt-marker" />
              </svg>
              <div className="sc-chart-labels">
                <span className="sc-chart-start">2022.11</span>
                <span className="sc-chart-mid-label">ChatGPT 上线</span>
                <span className="sc-chart-end">至今</span>
              </div>
            </div>
            <p className="sc-result">
              职业构成 &amp; 失业时长
              <br />
              <span className="sc-accent">无统计显著变化</span>
            </p>
            <p className="sc-note">AI 高暴露岗位</p>
          </div>
        </div>
      )}

      {/* Step 1: Strikethrough — the wrong question */}
      {step === 1 && (
        <div className="sc-center">
          <p className="sc-strike-wrap">
            <span className="sc-strike-text sc-strike-anim">AI 会不会替代工作</span>
          </p>
          <p className="sc-correct sc-rise-in-delay">这个问题本身就问错了</p>
        </div>
      )}

      {/* Step 2: Core thesis — "它改变的从来不是一个岗位" */}
      {step === 2 && (
        <div className="sc-center">
          <div className="sc-closing-block">
            <p className="sc-closing-line sc-rise-in">它改变的从来不是一个岗位</p>
            <p className="sc-closing-big sc-accent sc-rise-in-delay">
              而是岗位所在的
              <br />
              整个系统
            </p>
          </div>
        </div>
      )}

      {/* Step 3: Assembly line + SOP — concrete examples */}
      {step === 3 && (
        <div className="sc-center">
          <div className="sc-assembly-block sc-rise-in">
            <div className="sc-assembly-row">
              <div className="sc-conveyor-box">
                <span className="sc-conveyor-label">流水线</span>
              </div>
              <span className="sc-big-arrow">→</span>
              <div className="sc-conveyor-box sc-conveyor-big">
                <span className="sc-conveyor-label">重构整个工业</span>
              </div>
            </div>
            <p className="sc-assembly-caption">没有只替代一个工人</p>
          </div>
          <div className="sc-sop-block sc-rise-in-delay">
            <div className="sc-sop-flow">
              <span className="sc-sop-node sc-sop-box">SOP</span>
              <span className="sc-flow-arrow">→</span>
              <span className="sc-sop-node sc-sop-box">个人经验</span>
              <span className="sc-flow-arrow">→</span>
              <span className="sc-sop-node sc-sop-box sc-sop-highlight">组织可复制资产</span>
            </div>
            <p className="sc-sop-caption">没有只提升效率</p>
          </div>
        </div>
      )}

      {/* Step 4: Four domain doors — LLM's unique reach */}
      {step === 4 && (
        <div className="sc-center">
          <p className="sc-domain-kicker sc-rise-in">大语言模型的不同</p>
          <div className="sc-four-doors">
            <div className="sc-door sc-slide-left">
              <div className="sc-door-frame">
                <span className="sc-door-text">写作</span>
              </div>
            </div>
            <div className="sc-door sc-rise-in">
              <div className="sc-door-frame">
                <span className="sc-door-text">代码</span>
              </div>
            </div>
            <div className="sc-door sc-rise-in-delay">
              <div className="sc-door-frame">
                <span className="sc-door-text">分析</span>
              </div>
            </div>
            <div className="sc-door sc-slide-right">
              <div className="sc-door-frame">
                <span className="sc-door-text">设计</span>
              </div>
            </div>
          </div>
          <p className="sc-domain-caption sc-fade-in-delay">
            第一次伸进了这些白领自以为安全的房间
          </p>
        </div>
      )}
    </div>
  );
}
