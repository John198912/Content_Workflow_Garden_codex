import type { ChapterStepProps } from "../../registry/types";
import "./Delegation.css";

export default function Delegation({ step }: ChapterStepProps) {
  /* ── step 0: delegation gap ── */
  if (step === 0) {
    return (
      <div className="de-stage de-gap-scene">
        <span className="kicker de-gap-label de-anim-fade">
          委派缺口 · Delegation Gap
        </span>

        <div className="de-gap-hero">
          <span className="de-gap-num hero-num de-anim-scale">0–20%</span>
          <span className="de-gap-unit de-anim-fade-d">的任务「完全委派」给 AI</span>
        </div>

        <div className="de-bars de-anim-rise">
          <div className="de-bar-row">
            <span className="label-mono de-bar-name">工作中用过 AI</span>
            <div className="de-bar-track">
              <div className="de-bar-fill de-bar-60 de-anim-fill60" />
            </div>
            <span className="hero-num de-bar-val">60%</span>
          </div>
          <div className="de-bar-row">
            <span className="label-mono de-bar-name">完全委派给 AI</span>
            <div className="de-bar-track">
              <div className="de-bar-fill de-bar-15 de-anim-fill15" />
            </div>
            <span className="hero-num de-bar-val de-bar-val-accent">0–20%</span>
          </div>
        </div>

        <p className="pull-quote de-gap-quote de-anim-rise-d2">
          不是因为 AI 能力不够。
          <span className="de-gap-quote-em">是因为人不敢。</span>
        </p>
      </div>
    );
  }

  /* ── step 1: layer 1 — know what's worth doing ── */
  if (step === 1) {
    return (
      <div className="de-stage de-layer1-scene">
        <div className="de-layer-head de-anim-fade">
          <span className="kicker">第一层判断力</span>
          <h2 className="de-layer-title">知道什么值得做</h2>
        </div>

        <div className="de-cloud">
          <span className="de-tag de-tag-1 de-anim-tag1">领域经验</span>
          <span className="de-tag de-tag-2 de-anim-tag2">问题定义</span>
          <span className="de-tag de-tag-3 de-anim-tag3">「好」的标准</span>
          <span className="de-tag de-tag-4 de-anim-tag4">角度切入</span>
          <span className="de-tag de-tag-5 de-anim-tag5">完成度</span>
          <span className="de-tag de-tag-6 de-anim-tag6">细节取舍</span>
        </div>

        <div className="de-layer-note de-anim-rise-d2">
          <span className="label-mono de-note-label">AI 替代不了</span>
          <p className="de-note-text">
            在一个领域工作<span className="de-note-em">五年以上</span>——你多半已经有了
          </p>
        </div>
      </div>
    );
  }

  /* ── step 2: layer 2 — dare to delegate ── */
  if (step === 2) {
    return (
      <div className="de-stage de-layer2-scene">
        <div className="de-layer-head de-anim-fade">
          <span className="kicker">第二层判断力</span>
          <h2 className="de-layer-title">敢把能交的交出去</h2>
        </div>

        <div className="de-vs">
          <div className="de-vs-col de-vs-could">
            <span className="label-mono de-vs-cap">明明可以指挥 AI 做</span>
            <div className="de-vs-fig">
              <span className="hero-num de-vs-num de-anim-scale">12</span>
              <span className="de-vs-unit">件事</span>
            </div>
            <div className="de-vs-dots">
              {Array.from({ length: 12 }).map((_, i) => (
                <span
                  className="de-dot de-dot-on"
                  key={i}
                  style={{ animationDelay: `${220 + i * 55}ms` }}
                />
              ))}
            </div>
          </div>

          <div className="de-vs-divide de-anim-grow" />

          <div className="de-vs-col de-vs-did">
            <span className="label-mono de-vs-cap de-vs-cap-mute">你只让它做了</span>
            <div className="de-vs-fig">
              <span className="hero-num de-vs-num de-vs-num-accent de-anim-scale-d">5</span>
              <span className="de-vs-unit">件事</span>
            </div>
            <div className="de-vs-dots">
              {Array.from({ length: 12 }).map((_, i) => (
                <span
                  className={i < 5 ? "de-dot de-dot-on" : "de-dot de-dot-off"}
                  key={i}
                  style={{ animationDelay: `${620 + i * 40}ms` }}
                />
              ))}
            </div>
          </div>
        </div>

        <div className="de-mosquito de-anim-rise-d2">
          <svg className="de-cannon-svg" viewBox="0 0 620 220" aria-hidden>
            <rect x="50" y="78" width="330" height="40" className="de-cannon-barrel" />
            <rect x="368" y="70" width="24" height="56" className="de-cannon-muzzle" />
            <circle cx="106" cy="158" r="42" className="de-cannon-wheel" />
            <circle cx="106" cy="158" r="8" className="de-cannon-hub" />
            <g className="de-blast">
              <line x1="402" y1="98" x2="540" y2="84" className="de-blast-line" />
              <line x1="402" y1="98" x2="548" y2="100" className="de-blast-line" />
              <line x1="402" y1="98" x2="540" y2="116" className="de-blast-line" />
            </g>
            <circle cx="562" cy="92" r="6" className="de-mosquito-pt" />
            <line x1="556" y1="86" x2="549" y2="79" className="de-mosquito-wing" />
            <line x1="568" y1="86" x2="575" y2="79" className="de-mosquito-wing" />
          </svg>
          <p className="de-mosquito-line">你在用大炮打蚊子</p>
          <span className="label-mono de-mosquito-cap">
            AI 的能力是大炮 · 你只让它打蚊子（改文案 · 写邮件 · 做格式化）
          </span>
        </div>
      </div>
    );
  }

  /* ── step 3: self-amplification loop ── */
  if (step === 3) {
    return (
      <div className="de-stage de-loop-scene">
        <div className="de-loop-head de-anim-fade">
          <span className="kicker">安静的陷阱 · 差距会自我放大</span>
        </div>

        <div className="de-loops">
          <div className="de-loop de-loop-up de-anim-rise">
            <span className="label-mono de-loop-cap">专家 · 螺旋上升</span>
            <div className="de-loop-body">
              <svg className="de-loop-arrow" viewBox="0 0 200 200" aria-hidden>
                <defs>
                  <marker id="de-ah-up" viewBox="0 0 12 12" refX="9" refY="6" markerWidth="5" markerHeight="5" orient="auto">
                    <path d="M0,0 L12,6 L0,12 L3,6 Z" className="de-loop-head-up" />
                  </marker>
                </defs>
                <path d="M24,100 A76,76 0 1 1 100,24" className="de-loop-arc de-loop-arc-up" marker-end="url(#de-ah-up)" />
              </svg>
              <div className="de-loop-steps">
                <span className="de-loop-step de-ls-up-1">敢委派</span>
                <span className="de-loop-step de-ls-up-2">省时间</span>
                <span className="de-loop-step de-ls-up-3">做判断</span>
                <span className="de-loop-step de-ls-up-4">更强</span>
                <span className="de-loop-step de-ls-up-5">更敢委派</span>
              </div>
            </div>
          </div>

          <div className="de-loop de-loop-down de-anim-rise-d">
            <span className="label-mono de-loop-cap de-loop-cap-mute">新手 · 螺旋下降</span>
            <div className="de-loop-body">
              <svg className="de-loop-arrow" viewBox="0 0 200 200" aria-hidden>
                <defs>
                  <marker id="de-ah-down" viewBox="0 0 12 12" refX="9" refY="6" markerWidth="5" markerHeight="5" orient="auto">
                    <path d="M0,0 L12,6 L0,12 L3,6 Z" className="de-loop-head-down" />
                  </marker>
                </defs>
                <path d="M24,100 A76,76 0 1 0 100,24" className="de-loop-arc de-loop-arc-down" marker-end="url(#de-ah-down)" />
              </svg>
              <div className="de-loop-steps">
                <span className="de-loop-step de-ls-dn-1">不敢</span>
                <span className="de-loop-step de-ls-dn-2">自己扛</span>
                <span className="de-loop-step de-ls-dn-3">没时间</span>
                <span className="de-loop-step de-ls-dn-4">更不敢</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  /* ── step 4: ceiling + Adobe connection ── */
  return (
    <div className="de-stage de-ceil-scene">
      <div className="de-ceil-quote-block de-anim-rise">
        <span className="kicker de-ceil-label">人机协作的天花板</span>
        <p className="pull-quote de-ceil-quote">
          不在 AI 的能力，<br />
          在人的<em className="de-ceil-em">委派意愿</em>
        </p>
      </div>

      <div className="de-adobe">
        <div className="de-adobe-row de-anim-bar1">
          <span className="label-mono de-adobe-cap">坚持最终决策权留在人手</span>
          <div className="de-bar-track de-bar-track-wide">
            <div className="de-bar-fill de-bar-85 de-anim-fill85" />
          </div>
          <span className="hero-num de-adobe-val">85%</span>
        </div>
        <div className="de-adobe-row de-anim-bar2">
          <span className="label-mono de-adobe-cap">需要随时能查看 / 编辑 / 撤销</span>
          <div className="de-bar-track de-bar-track-wide">
            <div className="de-bar-fill de-bar-44 de-anim-fill44" />
          </div>
          <span className="hero-num de-adobe-val">44%</span>
        </div>
      </div>

      <p className="de-ceil-tail de-anim-fade-d2">
        你随时都要检查一遍——你其实<em className="de-ceil-tail-em">没有真正委派</em>任何东西
      </p>
    </div>
  );
}
