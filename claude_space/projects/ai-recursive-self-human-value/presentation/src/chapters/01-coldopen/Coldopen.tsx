import "./Coldopen.css";

export default function Coldopen({ step }: { step: number }) {
  if (step === 0) return (
    <div className="cd"><h1 className="cd-step0">即将过期的数据</h1></div>
  );
  if (step === 1) return (
    <div className="cd"><div className="cd-s1-stack">
      <div className="cd-s1-line">那个身份</div>
      <div className="cd-s1-line">那套技能</div>
      <div className="cd-s1-line">"因为是我在做所以值钱"</div>
    </div></div>
  );
  if (step === 2) return (
    <div className="cd"><div className="cd-s2">
      <p className="cd-s2-text"><span className="cd-s2-strike">不是不可替代</span><br/>是窗口还没被填平</p>
      <svg className="cd-win" width="180" height="220" viewBox="0 0 180 220" fill="none">
        <rect x="12" y="12" width="156" height="196" rx="4" stroke="var(--accent)" strokeWidth="3" fill="none"/>
        <rect x="20" y="20" width="64" height="80" rx="2" fill="var(--accent-soft)"/>
        <rect x="96" y="20" width="64" height="80" rx="2" fill="var(--accent-soft)"/>
        <rect x="20" y="116" width="64" height="80" rx="2" fill="var(--accent-soft)"/>
        <rect x="96" y="116" width="64" height="80" rx="2" fill="var(--accent-soft)"/>
        <line x1="90" y1="16" x2="90" y2="204" stroke="var(--accent)" strokeWidth="1.5" opacity="0.4"/>
        <line x1="16" y1="108" x2="164" y2="108" stroke="var(--accent)" strokeWidth="1.5" opacity="0.4"/>
        <path d="M52 214 l0 12 M52 226 l-6 -5 M52 226 l6 -5" stroke="var(--accent)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" opacity="0.5"/>
        <path d="M128 214 l0 12 M128 226 l-6 -5 M128 226 l6 -5" stroke="var(--accent)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" opacity="0.5"/>
      </svg>
    </div></div>
  );
  if (step === 3) return (
    <div className="cd"><div className="cd-s3">
      <p className="cd-s3-text">窗口关闭速度<br/>比你想象得快</p>
      <div className="cd-s3-num">10×</div>
    </div></div>
  );
  if (step === 4) return (
    <div className="cd"><div className="cd-s4">
      <h1 className="cd-s4-title">你的收入里<br/>哪些只是时机<br/>哪些才是你</h1>
      <div className="cd-s4-rule"/>
      <p className="cd-s4-sub">收入结构审计 · 2026</p>
    </div></div>
  );
  return null;
}
