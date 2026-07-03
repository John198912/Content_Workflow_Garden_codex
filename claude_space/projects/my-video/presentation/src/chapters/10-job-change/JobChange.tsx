import type { ChapterStepProps } from "../../registry/types";
import "./JobChange.css";

export default function JobChange({ step }: ChapterStepProps) {
  return (
    <div className="jc-scene">
      {/* Step 0: Job nameplate — the facade stays */}
      {step === 0 && (
        <div className="jc-center">
          <div className="jc-nameplate jc-rise-in">
            <p className="jc-nameplate-title">产品经理</p>
            <div className="jc-nameplate-mods">
              <div className="jc-mod jc-mod-shrink">
                <span className="jc-mod-name">流程跟踪</span>
                <span className="jc-mod-name">信息同步</span>
              </div>
              <div className="jc-mod jc-mod-glow">
                <span className="jc-mod-name jc-accent">需求定义</span>
                <span className="jc-mod-name jc-accent">系统设计</span>
                <span className="jc-mod-name jc-accent">风险决策</span>
              </div>
            </div>
          </div>
          <p className="jc-caption jc-fade-in-delay">岗位名字可能还在</p>
        </div>
      )}

      {/* Step 1: Value structure shift */}
      {step === 1 && (
        <div className="jc-center">
          <p className="jc-shift jc-rise-in">
            但岗位内部的<span className="jc-accent">价值结构</span>
          </p>
          <p className="jc-shift-sub jc-rise-in-delay">已经悄悄换了</p>
        </div>
      )}

      {/* Step 2: The hidden threat */}
      {step === 2 && (
        <div className="jc-center">
          <p className="jc-hidden jc-rise-in">
            这比<span className="jc-accent">失业</span>更隐蔽
          </p>
          <p className="jc-hidden-sub jc-rise-in-delay">也更要命</p>
        </div>
      )}
    </div>
  );
}
