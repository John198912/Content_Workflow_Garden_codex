import type { ChapterStepProps } from "../../registry/types";
import "./Inflection.css";

export default function Inflection({ step }: ChapterStepProps) {
  /* ── step 0: capability inflection ── 能力层面：拐点已到 */
  if (step === 0) {
    return (
      <div className="in-stage in-cap-scene">
        <div className="in-cap-head in-anim-rise">
          <span className="kicker in-cap-kicker">层面 一 · 能力</span>
          <h2 className="in-cap-title">
            拐点<span className="in-cap-em">已到</span>
          </h2>
        </div>

        {/* 能力补足度仪表盘：编程可补足 vs 判断力不可补足 */}
        <div className="in-cap-panel in-anim-panel">
          <div className="in-cap-row">
            <div className="in-row-head">
              <span className="in-row-name">编程能力</span>
              <span className="label-mono">AI 可补足</span>
            </div>
            <div className="in-bar-track">
              <div className="in-bar-fill in-fill-code" />
              <span className="in-bar-gap">差 5%</span>
            </div>
            <p className="in-row-src">Anthropic · 40 万次会话 · 成功率仅差 5%</p>
          </div>

          <hr className="rule in-cap-divide" />

          <div className="in-cap-row">
            <div className="in-row-head">
              <span className="in-row-name">领域判断力</span>
              <span className="label-mono">无法补足</span>
            </div>
            <div className="in-bar-track">
              <div className="in-bar-fill in-fill-judge" />
              <span className="in-mult-badge">
                <span className="hero-num in-mult-num">2~5</span>
                <span className="in-mult-x">×</span>
              </span>
            </div>
            <p className="in-row-src">专家产出 2 到 5 倍 · AI 学的是模式，不是体感</p>
          </div>
        </div>

        {/* 自助书自由落体标注 */}
        <div className="in-cap-fall in-anim-fall">
          <span className="label-mono in-fall-tag">Tim Ferriss · 自助书</span>
          <span className="in-fall-text">销量自由落体</span>
          <span className="in-fall-arrow" aria-hidden>
            ↓
          </span>
          <span className="in-fall-note">可被总结的知识的商业价值正在蒸发</span>
        </div>

        <div className="in-cap-ask pull-quote in-anim-ask">
          <p>你现在精进的能力——</p>
          <p className="in-ask-em">AI 三秒能答，还是需要一个泡了五年的人？</p>
        </div>
      </div>
    );
  }

  /* ── step 1: narrative inflection ── 叙事层面：拐点正在转折 */
  if (step === 1) {
    return (
      <div className="in-stage in-nar-scene">
        <div className="in-nar-head in-anim-rise">
          <span className="kicker in-nar-kicker">层面 二 · 叙事</span>
          <h2 className="in-nar-title">
            拐点<span className="in-nar-em">正在转折</span>
          </h2>
        </div>

        {/* 叙事转向箭头：旧叙事 → 新叙事 */}
        <div className="in-nar-pivot in-anim-pivot">
          <div className="in-pivot-old">
            <span className="in-pivot-q">AI 会替代创作者吗？</span>
            <span className="label-mono in-pivot-tag">旧叙事</span>
          </div>

          <svg className="in-pivot-arrow" viewBox="0 0 420 120" aria-hidden>
            <path
              className="in-arrow-path"
              d="M16 92 C 120 92, 150 28, 230 28 S 350 28, 396 28"
            />
            <path className="in-arrow-head" d="M384 18 L 398 28 L 384 38" />
          </svg>

          <div className="in-pivot-new">
            <span className="in-pivot-q in-pivot-new-q">AI 如何放大你的独特性</span>
            <span className="label-mono in-pivot-tag in-pivot-tag-new">新叙事</span>
          </div>
        </div>

        {/* Adobe 三词标注 */}
        <div className="in-nar-words in-anim-words">
          <span className="label-mono in-words-src">
            Adobe · 全球最大创意软件公司 · 创作者核心竞争力
          </span>
          <div className="in-words-row">
            <span className="in-word">视角</span>
            <span className="in-word-dot" aria-hidden>
              ·
            </span>
            <span className="in-word">判断力</span>
            <span className="in-word-dot" aria-hidden>
              ·
            </span>
            <span className="in-word">品味</span>
          </div>
          <span className="in-words-note">16000 位创作者在调查中表达 · 不是哲学推断，是商业信号</span>
        </div>

        <div className="in-nar-ask pull-quote in-anim-ask">
          <p>你用来定义自己价值的那套话语，</p>
          <p className="in-ask-em">是不是也该更新了？</p>
        </div>
      </div>
    );
  }

  /* ── step 2: economic inflection ── 经济层面：接近拐点但有反向张力 */
  return (
    <div className="in-stage in-eco-scene">
      <div className="in-eco-head in-anim-rise">
        <span className="kicker in-eco-kicker">层面 三 · 经济</span>
        <h2 className="in-eco-title">
          接近拐点<span className="in-eco-em">有反向张力</span>
        </h2>
      </div>

      {/* 趋势线：工具成本下降方向，但有波动 */}
      <div className="in-eco-chart in-anim-chart">
        <svg className="in-chart-svg" viewBox="0 0 960 360" aria-hidden>
          {/* 坐标轴 */}
          <line className="in-chart-axis" x1="80" y1="290" x2="900" y2="290" />
          <line className="in-chart-axis" x1="80" y1="60" x2="80" y2="290" />
          <text className="in-chart-axislabel" x="34" y="70">
            成本
          </text>
          <text className="in-chart-axislabel" x="860" y="315">
            时间
          </text>

          {/* 总体下降但有中间凸起（反向张力） */}
          <path
            className="in-chart-line"
            d="M100 92 L 240 142 L 370 122 L 492 188 L 624 148 L 756 214 L 892 172"
          />

          {/* 反向张力凸起点 */}
          <circle className="in-chart-bump" cx="492" cy="188" r="8" />
          <line className="in-chart-leader" x1="492" y1="180" x2="492" y2="104" />

          {/* 反向张力注释 */}
          <text className="in-chart-anno-title" x="492" y="96" textAnchor="middle">
            反向张力
          </text>
          <text className="in-chart-anno-sub" x="492" y="78" textAnchor="middle">
            OpenAI IPO · 估值目标 $1 万亿
          </text>
          <text className="in-chart-anno-sub" x="492" y="62" textAnchor="middle">
            盈利压力 → API 涨价
          </text>

          {/* 方向标注 */}
          <text className="in-chart-trend" x="888" y="160" textAnchor="end">
            工具成本 ↓
          </text>
        </svg>
      </div>

      <div className="in-eco-points in-anim-points">
        <div className="in-point">
          <span className="hero-num in-point-num">1 : 1.6</span>
          <span className="label-mono">OpenAI · 每赚 1 块花 1 块 6</span>
        </div>
        <div className="in-point">
          <span className="hero-num in-point-num in-point-win">盈利</span>
          <span className="label-mono">Anthropic · Claude Code 企业刚需</span>
        </div>
      </div>

      <div className="in-eco-quote pull-quote in-anim-ask">
        <p>方向对——</p>
        <p className="in-ask-em">但路径不是一路向下的直线。</p>
      </div>
    </div>
  );
}
