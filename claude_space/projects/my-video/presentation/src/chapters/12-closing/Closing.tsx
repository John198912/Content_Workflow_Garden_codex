import type { ChapterStepProps } from "../../registry/types";
import "./Closing.css";

export default function Closing({ step }: ChapterStepProps) {
  return (
    <div className="cl-scene">
      {/* Step 0: Three changing things */}
      {step === 0 && (
        <div className="cl-center">
          <div className="cl-three-things">
            <p className="cl-thing cl-thing-1 cl-rise-in">AI 公司的公共叙事会变</p>
            <p className="cl-thing cl-thing-2 cl-rise-in-delay">企业的组织策略会变</p>
            <p className="cl-thing cl-thing-3 cl-fade-in-slow">资本市场喜欢的故事更会变</p>
          </div>
        </div>
      )}

      {/* Step 1: The one constant */}
      {step === 1 && (
        <div className="cl-center">
          <div className="cl-constant cl-rise-in">
            <p className="cl-constant-label">唯一不会贬值的</p>
            <p className="cl-constant-main">
              是一个<span className="cl-accent">真实、稳定、能持续重构</span>
            </p>
            <p className="cl-constant-main">自己价值位置的你</p>
          </div>
        </div>
      )}

      {/* Step 2: Altman & Amodei */}
      {step === 2 && (
        <div className="cl-center">
          <p className="cl-names cl-rise-in">
            Altman <span className="cl-accent">改口</span>了
          </p>
          <p className="cl-names cl-rise-in-delay">
            Amodei <span className="cl-accent">软化</span>了
          </p>
          <p className="cl-names-sub cl-fade-in-slow">
            但你的人生不该押注在任何人的预言上
          </p>
        </div>
      )}

      {/* Step 3: Final farewell */}
      {step === 3 && (
        <div className="cl-center">
          <p className="cl-final-main cl-rise-in">
            我是走在前面半步，回头跟你说
          </p>
          <p className="cl-final-accent cl-accent cl-rise-in-delay">
            "这儿有个坑"
          </p>
          <p className="cl-final-main cl-rise-in-delay2">的同路人</p>
          <p className="cl-final-last cl-fade-in-slower">这一关，我们一起过</p>
        </div>
      )}
    </div>
  );
}
