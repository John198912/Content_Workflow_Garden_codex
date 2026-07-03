import type { ChapterStepProps } from "../../registry/types";
import "./Delegation.css";

/**
 * Chapter 7 · delegation — 委派缺口
 * CSS prefix: .de-   ·   5 steps (0–4)   ·   theme: newsroom-v2
 *
 * v2 dynamic signatures:
 *   step 0 — counter (0→20% / 0→60% ticker via @property) + bar gap
 *   step 1 — trace (ruler self-draw) + stagger (qualities reveal)
 *   step 2 — bar growth (capability vs delegated sliver) + glow (fear)
 *   step 3 — trace (spiral self-draw, expert up vs novice down) + glow (trap)
 *   step 4 — pulse (ceiling point) + adobe data
 */
export default function Delegation({ step }: ChapterStepProps) {
  /* ── step 0: delegation gap data — counter ticker ── */
  if (step === 0) {
    return (
      <div className="de-stage de-gap-scene">
        <div className="de-mesh" />
        <div className="de-gap-head">
          <span className="kicker">委派缺口 · 被跳过的发现</span>
        </div>
        <div className="de-gap-stats">
          <div className="de-gap-stat">
            <span className="de-stat-num-20" />
            <span className="de-stat-label">完全委派给 AI 的任务</span>
          </div>
          <div className="de-gap-stat">
            <span className="de-stat-num-60" />
            <span className="de-stat-label">工作中使用了 AI</span>
          </div>
        </div>
        <div className="de-gap-bars">
          <div className="de-bar-row">
            <span className="de-bar-row-label">使用 AI</span>
            <div className="de-bar-track">
              <div className="de-bar-fill-60" />
            </div>
          </div>
          <div className="de-bar-row">
            <span className="de-bar-row-label">完全委派</span>
            <div className="de-bar-track">
              <div className="de-bar-fill-20" />
            </div>
          </div>
        </div>
        <div className="de-gap-bracket">
          <span className="de-gap-bracket-line" />
          <span className="de-gap-bracket-text">委派缺口</span>
          <span className="de-gap-bracket-line" />
        </div>
        <p className="de-gap-statement">
          不是因为 AI 能力不够。是<em>因为人不敢</em>。
        </p>
      </div>
    );
  }

  /* ── step 1: judgment layer 1 — ruler self-draw + stagger ── */
  if (step === 1) {
    return (
      <div className="de-stage de-layer1-scene">
        <div className="de-mesh" />
        <div className="de-layer1-head">
          <span className="kicker">判断力 · 第一层</span>
          <h2 className="de-layer1-title">知道什么值得做</h2>
        </div>
        <div className="de-ruler-block">
          <svg className="de-ruler-svg" viewBox="0 0 120 400" aria-hidden>
            <line x1="60" y1="24" x2="60" y2="380" className="de-ruler-body" />
            <polygon points="60,8 52,24 68,24" className="de-ruler-arrow" />
            <line x1="36" y1="70" x2="84" y2="70" className="de-ruler-tick de-ruler-tick-1" />
            <line x1="36" y1="150" x2="84" y2="150" className="de-ruler-tick de-ruler-tick-2" />
            <line x1="36" y1="230" x2="84" y2="230" className="de-ruler-tick de-ruler-tick-3" />
            <line x1="36" y1="310" x2="84" y2="310" className="de-ruler-tick de-ruler-tick-4" />
          </svg>
          <div className="de-qualities">
            <div className="de-quality de-quality-1">
              <span className="de-quality-num">01</span>
              <span className="de-quality-text">
                领域经验
                <span>踩过的坑、见过的失败模式</span>
              </span>
            </div>
            <div className="de-quality de-quality-2">
              <span className="de-quality-num">02</span>
              <span className="de-quality-text">
                问题定义
                <span>知道从哪个角度切入</span>
              </span>
            </div>
            <div className="de-quality de-quality-3">
              <span className="de-quality-num">03</span>
              <span className="de-quality-text">
                "好"的标准
                <span>哪些细节可以放过、哪些必须死磕</span>
              </span>
            </div>
            <div className="de-quality de-quality-4">
              <span className="de-quality-num">04</span>
              <span className="de-quality-text">
                五年以上积累
                <span>你多半已经有了，只是低估了它</span>
              </span>
            </div>
          </div>
        </div>
        <p className="de-layer1-coda">
          没有人拿尺子量过<em>判断力</em>这个东西
        </p>
      </div>
    );
  }

  /* ── step 2: judgment layer 2 — capability vs delegated + glow ── */
  if (step === 2) {
    return (
      <div className="de-stage de-layer2-scene">
        <div className="de-mesh" />
        <div className="de-layer2-head">
          <span className="kicker">判断力 · 第二层</span>
          <h2 className="de-layer2-title">敢把能交的交出去</h2>
        </div>
        <div className="de-contrast">
          <div className="de-fear-glow" />
          <div className="de-capability">
            <span className="de-capability-label">AI 能做</span>
            <div className="de-capability-bar">
              <div className="de-capability-fill" />
            </div>
          </div>
          <div className="de-delegated">
            <span className="de-delegated-label">你敢让做</span>
            <div className="de-delegated-bar">
              <div className="de-delegated-fill" />
            </div>
          </div>
        </div>
        <div className="de-safe-tasks">
          <span className="de-safe-task">改文案</span>
          <span className="de-safe-task">写邮件</span>
          <span className="de-safe-task">做格式化</span>
        </div>
        <p className="de-layer2-coda">
          你在用<em>大炮</em>打蚊子
        </p>
      </div>
    );
  }

  /* ── step 3: quiet trap + self-amplifying spiral — trace + glow ── */
  if (step === 3) {
    return (
      <div className="de-stage de-spiral-scene">
        <div className="de-mesh" />
        <div className="de-spiral-head">
          <span className="kicker">安静的陷阱 · 自我放大循环</span>
        </div>
        <div className="de-spiral-pair">
          {/* expert — ascending spiral */}
          <div className="de-spiral-col">
            <svg className="de-spiral-svg" viewBox="0 0 280 380" aria-hidden>
              <path
                className="de-spiral-path-up"
                d="M 140,340 C 60,340 60,300 140,300 C 220,300 220,260 140,260 C 60,260 60,220 140,220 C 220,220 220,180 140,180 C 60,180 60,140 140,140 C 220,140 220,100 140,100 C 60,100 60,60 140,60"
              />
              <polygon
                points="140,42 130,62 150,62"
                className="de-spiral-arrow de-spiral-arrow-up"
              />
              <text x="18" y="325" className="de-spiral-label de-spiral-label-up de-spiral-label-1">敢委派</text>
              <text x="262" y="285" textAnchor="end" className="de-spiral-label de-spiral-label-up de-spiral-label-2">省时间</text>
              <text x="18" y="245" className="de-spiral-label de-spiral-label-up de-spiral-label-3">做判断</text>
              <text x="262" y="205" textAnchor="end" className="de-spiral-label de-spiral-label-up de-spiral-label-4">更强</text>
              <text x="18" y="85" className="de-spiral-label de-spiral-label-up de-spiral-label-5">更敢委派</text>
            </svg>
            <p className="de-spiral-cycle de-spiral-cycle-up">
              <em>螺旋上升</em>：敢委派 → 省时间 → 做判断 → 更强
            </p>
          </div>
          {/* novice — descending spiral */}
          <div className="de-spiral-col">
            <svg className="de-spiral-svg" viewBox="0 0 280 380" aria-hidden>
              <path
                className="de-spiral-path-down"
                d="M 140,60 C 60,60 60,100 140,100 C 220,100 220,140 140,140 C 60,140 60,180 140,180 C 220,180 220,220 140,220 C 60,220 60,260 140,260 C 220,260 220,300 140,300 C 60,300 60,340 140,340"
              />
              <polygon
                points="140,358 130,338 150,338"
                className="de-spiral-arrow de-spiral-arrow-down"
              />
              <text x="18" y="85" className="de-spiral-label de-spiral-label-down de-spiral-label-1">不敢</text>
              <text x="262" y="125" textAnchor="end" className="de-spiral-label de-spiral-label-down de-spiral-label-2">自己扛</text>
              <text x="18" y="165" className="de-spiral-label de-spiral-label-down de-spiral-label-3">没时间</text>
              <text x="262" y="205" textAnchor="end" className="de-spiral-label de-spiral-label-down de-spiral-label-4">更不敢</text>
            </svg>
            <p className="de-spiral-cycle de-spiral-cycle-down">
              <em>螺旋下降</em>：不敢 → 自己扛 → 没时间 → 更不敢
            </p>
          </div>
        </div>
        <div className="de-dots-row">
          {Array.from({ length: 12 }, (_, i) => (
            <span key={i} className={`de-dot${i < 5 ? " lit" : ""}`} />
          ))}
        </div>
        <p className="de-dots-caption">
          可以指挥 AI 做 <em>12</em> 件事，只让它做了 <em>5</em> 件
        </p>
        <p className="de-trap-note">
          不是因为不懂，是<em>因为不敢</em>
        </p>
      </div>
    );
  }

  /* ── step 4: ceiling thesis — pulse + adobe data ── */
  return (
    <div className="de-stage de-ceiling-scene">
      <div className="de-mesh" />
      <div className="de-ceiling-head">
        <span className="kicker">天花板 · 委派意愿</span>
      </div>
      <div className="de-ceiling-vis">
        <div className="de-ceiling-line-wrap">
          <div className="de-ceiling-line" />
          <div className="de-ceiling-pulse" />
          <span className="de-ceiling-label">天花板：人的委派意愿</span>
        </div>
        <div className="de-ceiling-bar-area">
          <div className="de-ceiling-bar-ghost" />
          <div className="de-ceiling-bar" />
          <span className="de-ceiling-bar-label">AI 能力</span>
        </div>
      </div>
      <div className="de-adobe-row">
        <div className="de-adobe-stat">
          <span className="de-adobe-num hero-num">85%</span>
          <span className="de-adobe-label">
            坚持最终决策权<br />永远留在人手里
          </span>
        </div>
        <div className="de-adobe-stat">
          <span className="de-adobe-num hero-num">44%</span>
          <span className="de-adobe-label">
            需要随时能<br />查看、编辑或撤销
          </span>
        </div>
      </div>
      <p className="de-ceiling-statement">
        人机协作的天花板，不在 AI 的能力，<br />
        在<em>人的委派意愿</em>
      </p>
      <p className="de-ceiling-coda">
        如果你随时都要检查一遍，你其实没有真正委派任何东西
      </p>
    </div>
  );
}
