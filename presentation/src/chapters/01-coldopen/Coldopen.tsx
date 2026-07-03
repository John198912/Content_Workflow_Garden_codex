import "./Coldopen.css";

interface Props {
  step: number;
}

export default function Coldopen({ step }: Props) {
  return (
    <div className="cd-stage">
      {/* ── step 0: Hero ── */}
      {step === 0 && (
        <div className="cd-hero">
          <span className="cd-hero-num cd-anim-hero">80%</span>
          <p className="cd-hero-sub cd-anim-hero-d">
            的代码，AI 写的
          </p>
          <p className="cd-hero-twist cd-anim-hero-d2">
            但你还没失业
          </p>
        </div>
      )}

      {/* ── step 1: 2026.6.4 — 五件事 ── */}
      {step === 1 && (
        <div className="cd-date">
          <span className="cd-date-label cd-anim-date">2026.6.4</span>
          <span className="cd-date-rule cd-anim-date" />
          <p className="cd-date-body cd-anim-date-d">
            同一天
            <br />
            五件事
          </p>
        </div>
      )}

      {/* ── step 2: Anthropic 博客 ── */}
      {step === 2 && (
        <div className="cd-stat">
          <p className="cd-stat-src cd-anim-fade">Anthropic 博客</p>
          <span className="cd-stat-num cd-anim-stat">80%+</span>
          <p className="cd-stat-desc cd-anim-fade-d">
            合并代码
            <br />
            不是人写的
          </p>
        </div>
      )}

      {/* ── step 3: 8倍 + 52倍 ── */}
      {step === 3 && (
        <div className="cd-multi">
          <div className="cd-multi-card cd-anim-multi1">
            <span className="cd-multi-num hero-num">8×</span>
            <p className="cd-multi-label">日均代码产出</p>
          </div>
          <div className="cd-multi-card cd-anim-multi2">
            <span className="cd-multi-num hero-num">52×</span>
            <p className="cd-multi-label">代码优化速度</p>
          </div>
        </div>
      )}

      {/* ── step 4: Mollick ── */}
      {step === 4 && (
        <div className="cd-quote">
          <span className="cd-quote-mark cd-anim-fade">"</span>
          <p className="cd-quote-body cd-anim-quote">
            "人机协作"框架
            <br />
            <em className="cd-quote-em">失效了</em>
          </p>
          <p className="cd-quote-attr cd-anim-fade-d">
            Ethan Mollick
            <span className="cd-quote-org"> · 沃顿商学院</span>
          </p>
        </div>
      )}

      {/* ── step 5: Cloudflare 57.4% ── */}
      {step === 5 && (
        <div className="cd-stat">
          <p className="cd-stat-src cd-anim-fade">Cloudflare</p>
          <span className="cd-stat-num cd-anim-stat cd-accent">
            57.4%
          </span>
          <p className="cd-stat-desc cd-anim-fade-d">
            互联网流量
            <br />
            来自机器人
          </p>
        </div>
      )}

      {/* ── step 6: 旧地图失效 ── */}
      {step === 6 && (
        <div className="cd-finale">
          <div className="cd-finale-row cd-anim-finale1">
            <span className="cd-finale-word">加速</span>
          </div>
          <div className="cd-finale-vs cd-anim-finale2">
            <span className="cd-vs-line rule" />
            <span className="cd-vs-text">VS</span>
            <span className="cd-vs-line rule" />
          </div>
          <div className="cd-finale-row cd-anim-finale3">
            <span className="cd-finale-word">喊停</span>
          </div>
          <p className="cd-finale-verdict cd-anim-finale4">
            旧地图失效了
          </p>
        </div>
      )}
    </div>
  );
}
