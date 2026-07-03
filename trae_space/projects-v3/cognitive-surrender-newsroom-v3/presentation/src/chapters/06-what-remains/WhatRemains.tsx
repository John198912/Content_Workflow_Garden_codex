import type { CSSProperties } from "react";
import type { ChapterStepProps } from "../../registry/types";
import "./WhatRemains.css";

export default function WhatRemains({ step }: ChapterStepProps) {

  if (step === 0) {
    return (
      <div className="wr-scene scene-pad wr-scale">
        <div className="wr-pan wr-low">电话号码<br />日常计算</div>
        <div className="wr-beam" />
        <div className="wr-pan wr-high">可以交出去</div>
        <h2>不是所有能力都要保留</h2>
      </div>
    );
  }

  if (step === 1) {
    return (
      <div className="wr-scene scene-pad wr-questions">
        {["没有 AI，我还能做吗？", "它对我的身份重要吗？", "我放弃它，换回什么？"].map((q) => (
          <div className="wr-question" key={q}>{q}</div>
        ))}
      </div>
    );
  }

  if (step === 2) {
    return (
      <div className="wr-scene scene-pad wr-core">
        {["写作初稿", "判断选题", "理解痛苦", "未来方向"].map((item, i) => (
          <div className="wr-orbit" style={{ "--i": i } as CSSProperties} key={item}>
            {item}
          </div>
        ))}
        <div className="wr-center">身份核心</div>
      </div>
    );
  }

  if (step === 3) {
    return (
      <div className="wr-scene scene-pad wr-worth">
        <h2>AI 能说很多话</h2>
        <p>但它不知道什么值得说。你知道。</p>
      </div>
    );
  }

  if (step === 4) {
    return (
      <div className="wr-scene scene-pad wr-final">
        <div className="wr-final-wheel">
          <span />
          <i />
        </div>
        <h1>方向盘还在你手里</h1>
        <p>你保留的东西，最后会变成你。</p>
      </div>
    );
  }

  return null;
}
