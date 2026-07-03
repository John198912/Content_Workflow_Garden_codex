import type { ChapterStepProps } from "../../registry/types";
import "./FourQuestions.css";

export default function FourQuestions({ step }: ChapterStepProps) {
  return (
    <div className="fq-scene">
      {/* Step 0: Transition */}
      {step === 0 && (
        <div className="fq-center">
          <p className="fq-transition fq-rise-in">不想给你标准答案</p>
          <p className="fq-transition-sub fq-fade-in-delay">想换四个问题问你</p>
          <p className="fq-transition-note fq-fade-in-slow">
            比任何 CEO 的预言都值得你今晚睡前想一想
          </p>
        </div>
      )}

      {/* Step 1: Question 1 */}
      {step === 1 && (
        <div className="fq-center">
          <div className="fq-question fq-rise-in">
            <span className="fq-q-num">01</span>
            <p className="fq-q-text">
              我的价值，是不是还停在<span className="fq-accent">可被流程化</span>的环节上？
            </p>
          </div>
        </div>
      )}

      {/* Step 2: Question 2 */}
      {step === 2 && (
        <div className="fq-center">
          <div className="fq-question fq-rise-in">
            <span className="fq-q-num">02</span>
            <p className="fq-q-text">
              我能<span className="fq-accent">定义问题</span>，还是只会完成任务？
            </p>
          </div>
        </div>
      )}

      {/* Step 3: Question 3 */}
      {step === 3 && (
        <div className="fq-center">
          <div className="fq-question fq-rise-in">
            <span className="fq-q-num">03</span>
            <p className="fq-q-text">
              工具我能<span className="fq-accent">整合起来用</span>，还是就把 AI 当个聊天框？
            </p>
          </div>
        </div>
      )}

      {/* Step 4: Question 4 */}
      {step === 4 && (
        <div className="fq-center">
          <div className="fq-question fq-rise-in">
            <span className="fq-q-num">04</span>
            <p className="fq-q-text">
              我能承担<span className="fq-accent">判断和后果</span>，还是只会等指令？
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
