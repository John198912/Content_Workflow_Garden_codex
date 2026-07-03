import type { ChapterStepProps } from "../../registry/types";
import { MaskReveal } from "../../components/MaskReveal";
import "./FearLayers2.css";

export default function FearLayers2({ step }: ChapterStepProps) {
  if (step === 0) {
    return (
      <div className="fl2-stage fl2-tech-scene">
        <div className="fl2-layer-tag">第 4 层</div>
        <h2 className="fl2-layer-title fl2-fade-up">技术自主性恐惧</h2>
        <p className="fl2-layer-sub fl2-fade-up" style={{ ["--i" as string]: "1" }}>「方向不是我选的」</p>
        <div className="fl2-curves fl2-fade-up" style={{ ["--i" as string]: "2" }}>
          <svg viewBox="0 0 400 200" className="fl2-curve-svg">
            <line x1="0" y1="180" x2="400" y2="180" stroke="var(--rule)" strokeWidth="1" />
            <line x1="0" y1="0" x2="0" y2="180" stroke="var(--rule)" strokeWidth="1" />
            <path d="M 0 160 Q 200 140 400 120" stroke="var(--text-mute)" strokeWidth="3" fill="none" className="fl2-draw-linear" />
            <path d="M 0 170 C 100 168 200 140 300 60 S 380 10 400 5" stroke="var(--accent)" strokeWidth="3" fill="none" className="fl2-draw-expo" />
            <text x="180" y="155" fill="var(--text-mute)" fontSize="13" fontFamily="var(--font-mono)">人类社会 · 线性</text>
            <text x="280" y="30" fill="var(--accent)" fontSize="13" fontFamily="var(--font-mono)">技术 · 指数</text>
            <text x="320" y="100" fill="var(--accent)" fontSize="20" fontFamily="var(--font-display-en)" fontStyle="italic">不可能对齐</text>
          </svg>
        </div>
        <p className="fl2-concept fl2-fade-up" style={{ ["--i" as string]: "3" }}>
          Ellul（埃吕尔）：技术自驱动的效率系统，自己定义什么是需求
        </p>
      </div>
    );
  }

  if (step === 1) {
    return (
      <div className="fl2-stage fl2-china-speed">
        <div className="fl2-speed-header fl2-fade-up">
          <span className="fl2-speed-kicker">中国信通院 · 工信部直属</span>
        </div>
        <div className="fl2-speed-grid">
          <div className="fl2-speed-card fl2-slide-right" style={{ ["--i" as string]: "0" }}>
            <span className="hero-num fl2-speed-num">16<span className="fl2-suffix">倍</span></span>
            <p className="fl2-speed-label">Token 调用量<br />2025 年增长</p>
          </div>
          <div className="fl2-speed-card fl2-slide-right" style={{ ["--i" as string]: "1" }}>
            <span className="hero-num fl2-speed-num">15<span className="fl2-suffix">%</span></span>
            <p className="fl2-speed-label">2028 年日常决策<br />由 AI 自主完成</p>
            <span className="fl2-speed-source">Gartner 预测</span>
          </div>
          <div className="fl2-speed-card fl2-slide-right" style={{ ["--i" as string]: "2" }}>
            <span className="fl2-speed-tag">「人工智能+」</span>
            <p className="fl2-speed-label">国务院 2025.08<br />自上而下全面推进</p>
          </div>
        </div>
        <p className="fl2-speed-note fl2-fade-up" style={{ ["--i" as string]: "3" }}>
          快的不是技术，是技术系统的自加速逻辑
        </p>
      </div>
    );
  }

  if (step === 2) {
    return (
      <div className="fl2-stage fl2-autonomy-scene">
        <div className="fl2-layer-tag">第 5 层</div>
        <h2 className="fl2-layer-title fl2-title-stamp">自主性恐惧</h2>
        <p className="fl2-layer-sub fl2-fade-up" style={{ ["--i" as string]: "1" }}>「我失去了做选择的意义」</p>
        <div className="fl2-concept-box fl2-scale-pop" style={{ ["--i" as string]: "0" }}>
          <span className="fl2-concept-author">赵汀阳 · 中国社科院哲学所</span>
          <p className="fl2-concept-en">choose <span className="fl2-vs">vs</span> choose with consequence</p>
          <p className="fl2-concept-zh">AI 能做出最优选择，但做不到有后果的选择<br />你能选错，所以你的选择有意义</p>
        </div>
      </div>
    );
  }

  if (step === 3) {
    return (
      <div className="fl2-stage fl2-han-scene">
        <div className="fl2-han-card fl2-slide-left">
          <span className="fl2-han-author">韩炳哲 Byung-Chul Han</span>
          <span className="fl2-han-book">《倦怠社会》</span>
        </div>
        <div className="fl2-han-compare fl2-scale-pop" style={{ ["--i" as string]: "0" }}>
          <div className="fl2-han-left">
            <span className="fl2-han-label">AI 不命令你</span>
            <span className="fl2-han-mode">命令</span>
          </div>
          <div className="fl2-han-arrow">→</div>
          <div className="fl2-han-right">
            <span className="fl2-han-label fl2-accent">它「建议」你</span>
            <span className="fl2-han-mode fl2-accent">建议</span>
          </div>
        </div>
        <p className="fl2-han-quote fl2-fade-up" style={{ ["--i" as string]: "2" }}>
          选择不再从你的犹豫中产生，而是从概率分布中生成
        </p>
      </div>
    );
  }

  if (step === 4) {
    return (
      <div className="fl2-stage fl2-identity-scene">
        <div className="fl2-layer-tag">第 6 层</div>
        <h2 className="fl2-layer-title fl2-title-slide">身份恐惧</h2>
        <p className="fl2-layer-sub fl2-fade-up" style={{ ["--i" as string]: "1" }}>「如果 AI 能做我做的一切，我是什么？」</p>
        <div className="fl2-identity-grid">
          <div className="fl2-id-card fl2-rise-stagger" style={{ ["--i" as string]: "0" }}>
            <span className="fl2-id-author">赵汀阳</span>
            <span className="fl2-id-concept">自反性</span>
            <p className="fl2-id-desc">我在思考时，<br />知道自己在思考<br />AI 不知道自己在输出</p>
          </div>
          <div className="fl2-id-card fl2-rise-stagger" style={{ ["--i" as string]: "1" }}>
            <span className="fl2-id-author">马克思</span>
            <span className="fl2-id-concept">异化</span>
            <p className="fl2-id-desc">你与劳动产品分离<br />「十年寒窗<br />不如 AI 一秒」</p>
          </div>
        </div>
      </div>
    );
  }

  if (step === 5) {
    return (
      <div className="fl2-stage fl2-emotion-scene">
        <div className="fl2-layer-tag">第 7 层</div>
        <h2 className="fl2-layer-title fl2-title-stamp">情感异化恐惧</h2>
        <div className="fl2-emotion-data">
          <div className="fl2-em-stat fl2-stamp-in" style={{ ["--i" as string]: "0" }}>
            <span className="hero-num fl2-em-num">10%</span>
            <p className="fl2-em-label">用 AI 做<br />情感支持</p>
          </div>
          <div className="fl2-em-stat fl2-stamp-in" style={{ ["--i" as string]: "1" }}>
            <span className="hero-num fl2-em-num">4%</span>
            <p className="fl2-em-label">用 AI 做<br />陪伴</p>
          </div>
        </div>
        <div className="fl2-turkle fl2-fade-up" style={{ ["--i" as string]: "2" }}>
          <span className="fl2-turkle-author">Turkle（特克尔）· MIT</span>
          <span className="fl2-turkle-book">《群体性孤独》Alone Together</span>
          <p className="fl2-turkle-desc">给你连接的幻觉，同时让你远离真实的连接</p>
        </div>
      </div>
    );
  }

  if (step === 6) {
    return (
      <div className="fl2-stage fl2-not-there-scene">
        <MaskReveal show duration={900}>
          <h2 className="fl2-hero-quote">它在回应你</h2>
        </MaskReveal>
        <MaskReveal show delay={500} duration={900}>
          <h2 className="fl2-hero-quote fl2-accent">但它不在那里</h2>
        </MaskReveal>
        <p className="fl2-not-there-sub fl2-fade-up" style={{ ["--i" as string]: "2" }}>
          山谷给你回声，但山谷不在那里
        </p>
      </div>
    );
  }

  return (
    <div className="fl2-stage fl2-exist-scene">
      <div className="fl2-layer-tag">第 8 层</div>
      <h2 className="fl2-layer-title fl2-clip-wipe">存在论恐惧</h2>
      <div className="fl2-exist-concepts">
        <div className="fl2-exist-card fl2-clip-wipe" style={{ ["--i" as string]: "0" }}>
          <span className="fl2-exist-author">赵汀阳</span>
          <span className="fl2-exist-concept">有限性时间</span>
          <p className="fl2-exist-desc">意义建立在有限之上<br />因为会死，所以珍惜</p>
        </div>
        <div className="fl2-exist-card fl2-clip-wipe" style={{ ["--i" as string]: "1" }}>
          <span className="fl2-exist-author">Graeber（格雷伯）</span>
          <span className="fl2-exist-concept">《毫无意义的工作》</span>
          <p className="fl2-exist-desc">人类最珍视的东西<br />往往跟效率毫无关系</p>
        </div>
      </div>
      <MaskReveal show delay={800} duration={800}>
        <p className="fl2-exist-quote">
          AI 不会死，所以它不懂你为什么而活。<br />
          <span className="fl2-accent">你会死，所以你懂。</span>
        </p>
      </MaskReveal>
    </div>
  );
}
