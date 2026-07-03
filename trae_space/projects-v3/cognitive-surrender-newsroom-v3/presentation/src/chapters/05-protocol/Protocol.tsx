import type { ChapterStepProps } from "../../registry/types";
import "./Protocol.css";

export default function Protocol({ step }: ChapterStepProps) {

  if (step === 0) {
    return (
      <div className="pr-scene scene-pad pr-timer">
        <div className="pr-clock">
          <span>30</span>
          <i />
        </div>
        <h2>认知协议</h2>
        <div className="pr-three">
          <b>预判</b>
          <b>不确定</b>
          <b>无 AI 练习</b>
        </div>
      </div>
    );
  }

  if (step === 1) {
    return (
      <div className="pr-scene scene-pad pr-card-shot">
        <div className="pr-card">
          <span className="label-mono">BEFORE AI</span>
          <strong>我以为：</strong>
          <p>先把自己的粗糙判断写下来。</p>
        </div>
        <div className="pr-ai-card">AI 回答稍后再进场</div>
      </div>
    );
  }

  if (step === 2) {
    return (
      <div className="pr-scene scene-pad pr-compare">
        <div className="pr-mini-card">一致：验证</div>
        <div className="pr-mini-card">不同：对话</div>
        <div className="pr-mini-card pr-empty">没有预判：空白被填</div>
      </div>
    );
  }

  if (step === 3) {
    return (
      <div className="pr-scene scene-pad pr-cracks">
        <h2>让 AI 解释不确定</h2>
        {["哪里可能错？", "反对意见是什么？", "哪里需要真实数据？"].map((item) => (
          <div className="pr-question" key={item}>{item}</div>
        ))}
        <div className="pr-crack-line" />
      </div>
    );
  }

  if (step === 4) {
    return (
      <div className="pr-scene scene-pad pr-practice">
        {["初稿", "选题", "难题"].map((item) => (
          <div className="pr-practice-card" key={item}>
            <span className="label-mono">NO AI</span>
            <strong>{item}</strong>
          </div>
        ))}
        <h2>卡住一会儿</h2>
      </div>
    );
  }

  return null;
}
