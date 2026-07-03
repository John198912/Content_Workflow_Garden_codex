import type { ChapterStepProps } from "../../registry/types";
import "./Repricing.css";

export default function Repricing({ step }: ChapterStepProps) {
  /* ── step 0: four signals recap → core thesis ── */
  if (step === 0) {
    return (
      <div className="re-stage re-recap-scene">
        <div className="re-recap-head">
          <span className="kicker re-anim-fade">四条信号 · 指向同一命题</span>
        </div>
        <hr className="rule re-recap-rule re-anim-grow" />

        <div className="re-recap-grid">
          <div className="re-sig re-anim-sig1">
            <span className="re-sig-no hero-num">01</span>
            <p className="re-sig-src label-mono">Anthropic · 40万次会话</p>
            <p className="re-sig-line">编程可替代<span className="re-sig-dim">（差 5%）</span></p>
            <p className="re-sig-line re-sig-accent">判断力不可替代<span className="re-sig-dim">（2–5 倍）</span></p>
          </div>
          <div className="re-sig re-anim-sig2">
            <span className="re-sig-no hero-num">02</span>
            <p className="re-sig-src label-mono">OpenAI · 泄露财报</p>
            <p className="re-sig-line">工具成本越来越低</p>
            <p className="re-sig-line re-sig-accent">但你拿工具做什么？</p>
          </div>
          <div className="re-sig re-anim-sig3">
            <span className="re-sig-no hero-num">03</span>
            <p className="re-sig-src label-mono">Adobe · 8国 16000人</p>
            <p className="re-sig-line">93% 更快产出</p>
            <p className="re-sig-line re-sig-accent">视角 · 判断力 · 品味</p>
          </div>
          <div className="re-sig re-anim-sig4">
            <span className="re-sig-no hero-num">04</span>
            <p className="re-sig-src label-mono">Tim Ferriss · 销量</p>
            <p className="re-sig-line">信息型自助书 ↓26%</p>
            <p className="re-sig-line re-sig-accent">血写的故事吃不了</p>
          </div>
        </div>

        <div className="re-thesis re-anim-thesis">
          <div className="re-thesis-arrows">
            <div className="re-arrow re-arrow-down">
              <span className="re-arrow-label">可 token 化的知识</span>
              <span className="re-arrow-sym hero-num">↓</span>
              <span className="re-arrow-tag label-mono">贬值</span>
            </div>
            <div className="re-arrow re-arrow-up">
              <span className="re-arrow-label">不可 token 化的判断力</span>
              <span className="re-arrow-sym hero-num">↑</span>
              <span className="re-arrow-tag label-mono">升值</span>
            </div>
          </div>
          <p className="re-thesis-line">AI 正在<span className="re-thesis-em"> 重新定价 </span></p>
        </div>
      </div>
    );
  }

  /* ── step 1: tokenizable knowledge — 200页书 坍缩成 问AI一句话 ── */
  if (step === 1) {
    return (
      <div className="re-stage re-token-scene">
        <div className="re-token-head">
          <span className="kicker re-anim-fade">可 token 化的知识</span>
        </div>

        <div className="re-collapse">
          {/* 200-page book */}
          <div className="re-book re-anim-book">
            <div className="re-book-spine" />
            <div className="re-book-cover">
              <span className="re-book-pages hero-num">200</span>
              <span className="re-book-pages-unit">页</span>
              <span className="re-book-title">自助书</span>
            </div>
            <span className="re-book-note label-mono">花 200 页来学</span>
          </div>

          {/* collapse arrow */}
          <div className="re-collapse-mid re-anim-arrow">
            <span className="re-collapse-text">坍缩</span>
            <svg viewBox="0 0 200 24" className="re-collapse-svg" aria-hidden>
              <line x1="6" y1="12" x2="170" y2="12" className="re-collapse-line" />
              <path d="M156 3 L182 12 L156 21" className="re-collapse-head" />
            </svg>
            <span className="re-collapse-sub label-mono">三秒给答案</span>
          </div>

          {/* ask AI one line */}
          <div className="re-ask re-anim-ask">
            <div className="re-ask-bubble">
              <span className="re-ask-prompt label-mono">问 AI</span>
              <span className="re-ask-line">一句话就够了</span>
            </div>
          </div>
        </div>

        <div className="re-token-tags re-anim-tags">
          <span className="re-tag">Excel 透视表怎么做</span>
          <span className="re-tag">Python 爬虫怎么写</span>
          <span className="re-tag">营销漏斗有几个阶段</span>
        </div>

        <div className="re-fall re-anim-fall">
          <span className="re-fall-label">自助书</span>
          <span className="re-fall-verb">自由落体</span>
          <span className="re-fall-num hero-num">−26%</span>
        </div>
      </div>
    );
  }

  /* ── step 2: non-tokenizable judgment — 行业浸泡长出的判断 ── */
  if (step === 2) {
    return (
      <div className="re-stage re-judge-scene">
        <div className="re-judge-head">
          <span className="kicker re-anim-fade">不可 token 化的判断力</span>
          <span className="re-judge-sub re-anim-fade-d">5–10 年行业浸泡长出来的</span>
        </div>

        <div className="re-cloud">
          <span className="re-cloud-tag re-ct-lg re-anim-c1">踩过的坑</span>
          <span className="re-cloud-tag re-anim-c2">见过的失败模式</span>
          <span className="re-cloud-tag re-ct-lg re-anim-c3">肌肉直觉</span>
          <span className="re-cloud-tag re-anim-c4">什么可行 / 什么不行</span>
          <span className="re-cloud-tag re-ct-lg re-anim-c5">嗅觉</span>
          <span className="re-cloud-tag re-anim-c6">这件事值不值得做</span>
        </div>

        <div className="re-judge-punch pull-quote re-anim-punch">
          <p className="re-judge-line">不是信息，是判断。</p>
          <p className="re-judge-line re-judge-em">信息可以 token 化，判断不行。</p>
        </div>
      </div>
    );
  }

  /* ── step 3: leverage + repricing ── */
  return (
    <div className="re-stage re-lever-scene">
      <div className="re-lever-head">
        <span className="kicker re-anim-fade">杠杆 · 重新定价</span>
      </div>

      <div className="re-lever-body">
        {/* SVG lever: AI force down → output up, fulcrum = 你知道往哪撬 */}
        <svg viewBox="0 0 900 340" className="re-lever-svg re-anim-lever" aria-hidden>
          {/* ground */}
          <line x1="70" y1="300" x2="830" y2="300" className="re-lever-ground" />
          {/* fulcrum */}
          <path d="M450 300 L422 232 L478 232 Z" className="re-lever-fulcrum" />
          {/* beam: left low (pushed down), right high (lifted) */}
          <line x1="170" y1="258" x2="760" y2="186" className="re-lever-beam re-lever-draw-beam" />
          {/* AI force on left (down) */}
          <line x1="225" y1="86" x2="225" y2="244" className="re-lever-force re-lever-draw-force" />
          <path d="M211 230 L225 250 L239 230" className="re-lever-force-head" />
          <text x="225" y="70" textAnchor="middle" className="re-lever-text">AI · 越来越强的杠杆</text>
          {/* output on right (up) */}
          <line x1="700" y1="200" x2="700" y2="108" className="re-lever-out re-lever-draw-out" />
          <path d="M686 122 L700 102 L714 122" className="re-lever-out-head" />
          <text x="700" y="92" textAnchor="middle" className="re-lever-text">产出</text>
          {/* fulcrum label */}
          <text x="450" y="324" textAnchor="middle" className="re-lever-fulcrum-text">支点 = 你知道往哪撬</text>
        </svg>

        <div className="re-lever-compare re-anim-compare">
          <div className="re-cmp re-cmp-expert">
            <span className="re-cmp-role label-mono">专家</span>
            <span className="re-cmp-act">12 次动作</span>
            <span className="re-cmp-arrow">→</span>
            <span className="re-cmp-out hero-num">3200 字</span>
          </div>
          <div className="re-cmp re-cmp-novice">
            <span className="re-cmp-role label-mono">新手</span>
            <span className="re-cmp-act">5 次动作</span>
            <span className="re-cmp-arrow">→</span>
            <span className="re-cmp-out hero-num">600 字</span>
          </div>
          <p className="re-cmp-note">差距不在 AI 的能力，在人的指挥能力</p>
        </div>
      </div>

      <div className="re-reprice re-anim-reprice">
        <p className="re-reprice-line">
          有些<span className="re-reprice-up">升值</span>，有些<span className="re-reprice-down">贬值</span>
        </p>
        <p className="re-reprice-tail">市场价格已经变了</p>
      </div>
    </div>
  );
}
