import type { ChapterStepProps } from "../../registry/types";
import "./EnhancementLogic.css";

export default function EnhancementLogic({ step }: ChapterStepProps) {
  return (
    <div className="el-scene">
      {/* Step 0: Logic chain diagram */}
      {step === 0 && (
        <div className="el-center el-step0">
          <div className="el-chain">
            <div className="el-chain-node el-chain-node-1 el-rise-in">KPI = "AI 用量"</div>
            <svg className="el-chain-arrow-svg" viewBox="0 0 80 24" width="80" height="24">
              <line x1="8" y1="12" x2="64" y2="12" className="el-chain-arrow-line" />
              <polyline points="56,4 68,12 56,20" className="el-chain-arrow-head" />
            </svg>
            <div className="el-chain-node el-chain-node-2 el-rise-in-delay">组织优化指标</div>
            <svg className="el-chain-arrow-svg" viewBox="0 0 80 24" width="80" height="24">
              <line x1="8" y1="12" x2="64" y2="12" className="el-chain-arrow-line" />
              <polyline points="56,4 68,12 56,20" className="el-chain-arrow-head" />
            </svg>
            <div className="el-chain-node el-chain-node-3 el-rise-in-long el-chain-discord">≠ 真实产出</div>
          </div>
          <div className="el-discord-line el-fade-in-slow" />
        </div>
      )}

      {/* Step 1: Title question */}
      {step === 1 && (
        <div className="el-center">
          <div className="el-title-question el-rise-in">
            增强叙事
          </div>
          <div className="el-title-why el-fade-in-delay">
            为什么对 AI 公司更安全？
          </div>
        </div>
      )}

      {/* Step 2: Fork diagram — left path active */}
      {step === 2 && (
        <div className="el-center">
          <div className="el-fork">
            <div className="el-fork-top el-rise-in">两种叙事路径</div>
            <div className="el-fork-columns">
              <div className="el-fork-col el-fork-left el-fork-active el-slide-left">
                <div className="el-fork-path-name">替代叙事</div>
                <div className="el-fork-questions">
                  <div className="el-fork-q el-fork-q1">算力成本？</div>
                  <div className="el-fork-q el-fork-q2">治理成本？</div>
                  <div className="el-fork-q el-fork-q3">错误成本？</div>
                </div>
                <div className="el-fork-bottom-text">真的比人便宜吗？</div>
              </div>
              <div className="el-fork-col el-fork-right el-fork-dimmed">
                <div className="el-fork-path-name">增强叙事</div>
                <div className="el-fork-placeholder" />
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Step 3: Both paths — right lights up */}
      {step === 3 && (
        <div className="el-center">
          <div className="el-fork">
            <div className="el-fork-top el-fade-in">两种叙事路径</div>
            <div className="el-fork-columns">
              <div className="el-fork-col el-fork-left el-fork-dimmed el-fade-in">
                <div className="el-fork-path-name">替代叙事</div>
                <div className="el-fork-questions">
                  <div className="el-fork-q el-fork-q1">算力成本？</div>
                  <div className="el-fork-q el-fork-q2">治理成本？</div>
                  <div className="el-fork-q el-fork-q3">错误成本？</div>
                </div>
              </div>
              <div className="el-fork-col el-fork-right el-fork-active el-rise-in">
                <div className="el-fork-path-name">增强叙事</div>
                <div className="el-fork-check">✓</div>
              </div>
            </div>
            <div className="el-final-message el-rise-in-delay">
              不必立刻算那笔可能算不平的账
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
