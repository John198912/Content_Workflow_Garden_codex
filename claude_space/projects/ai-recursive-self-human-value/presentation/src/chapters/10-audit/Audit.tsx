import "./Audit.css";

export default function Audit({ step }: { step: number }) {
  const Dancer = () => (
    <svg width="100" height="180" viewBox="0 0 100 180" fill="none">
      <ellipse cx="50" cy="168" rx="40" ry="6" fill="var(--accent-soft)" opacity="0.5"/>
      <circle cx="50" cy="44" r="10" stroke="var(--accent)" strokeWidth="2" fill="none"/>
      <line x1="50" y1="54" x2="48" y2="106" stroke="var(--accent)" strokeWidth="2" strokeLinecap="round"/>
      <line x1="48" y1="106" x2="38" y2="160" stroke="var(--text)" strokeWidth="2.5" strokeLinecap="round"/>
      <path d="M48 106 Q68 90 74 78" stroke="var(--text)" strokeWidth="2" strokeLinecap="round" fill="none"/>
      <path d="M44 66 Q22 46 26 32" stroke="var(--text)" strokeWidth="2" strokeLinecap="round" fill="none"/>
      <path d="M54 64 Q78 44 74 30" stroke="var(--text)" strokeWidth="2" strokeLinecap="round" fill="none"/>
      <ellipse cx="48" cy="104" rx="24" ry="8" stroke="var(--accent)" strokeWidth="1.5" fill="var(--accent-soft)" opacity="0.6"/>
      <path d="M16 0 L38 144 L62 144 L84 0" fill="var(--accent-soft)" opacity="0.06"/>
    </svg>
  );
  return (<>
    {step === 0 && (
      <div className="au"><div className="au-col au-in">
        <div className="au-def"><div className="au-def-letter au-def-letter-x">X</div><div className="au-def-label">需求侧</div><div className="au-def-q">AI来做，质量一样甚至更好<br/>客户还会付你现在的价吗？</div><div className="au-def-a">不会——"你在做"本身就是溢价 → 标X</div></div>
      </div></div>
    )}
    {step === 1 && (
      <div className="au"><div className="au-col au-in">
        <div className="au-def"><div className="au-def-letter au-def-letter-y">Y</div><div className="au-def-label">供给侧</div><div className="au-def-q">AI十分之一成本做到八成<br/>客户会犹豫吗？</div><div className="au-def-a">他们会走——价值建立在"还没有便宜替代方案"上 → 标Y</div></div>
      </div></div>
    )}
    {step === 2 && (
      <div className="au"><div className="au-col au-in">
        <div className="au-h"><span className="au-x">X</span> 是你的护城河<br/><span className="au-y">Y</span> 是你的窗口</div>
        <div className="au-h" style={{fontSize:60,color:"var(--accent)"}}>窗口会关</div>
        <div style={{fontFamily:"var(--font-body)",fontSize:20,color:"var(--text-mute)",textAlign:"center"}}>标出来的Y可能让你不安<br/>但只有标出来才知道把自己练在哪</div>
      </div></div>
    )}
    {step === 3 && (
      <div className="au"><div className="au-col au-in">
        <div className="au-h" style={{fontSize:38}}>不要一次标完<br/>就觉得万事大吉</div>
        <svg width="80" height="80" viewBox="0 0 80 80"><circle cx="40" cy="40" r="30" stroke="var(--accent)" strokeWidth="2" fill="none" strokeDasharray="8 4"/><path d="M28 36 l12 8 l12-16" stroke="var(--accent)" strokeWidth="2.5" fill="none" strokeLinecap="round" strokeLinejoin="round"/></svg>
        <div className="au-h" style={{fontSize:34}}>X和Y会变——<br/>海平面在涨</div>
        <div style={{fontFamily:"var(--font-body)",fontSize:20,color:"var(--text-mute)",textAlign:"center"}}>判断力不是存量<br/>你每月的审计就是你的练习场</div>
      </div></div>
    )}
    {step === 4 && (
      <div className="au"><div className="au-col au-in">
        <div className="au-h" style={{fontSize:44}}>一个机器人明年<br/>变成很多机器人<br/>但<span style={{color:"var(--accent)",fontWeight:700}}>芭蕾舞者的数量不变</span></div>
        <Dancer/>
        <div style={{fontFamily:"var(--font-body)",fontSize:20,color:"var(--text-mute)",textAlign:"center"}}>不是造不出会跳舞的机器<br/>而是人来看芭蕾<br/>看的是另一个人类在重力下的挣扎</div>
      </div></div>
    )}
    {step === 5 && (
      <div className="au"><div className="au-col au-in">
        <div className="au-final">那是你的芭蕾</div>
        <div className="au-final-sub">你每月在X和Y之间纠结的那几分钟<br/>没有标准答案，没有保障<br/>那是你在你自己的重力下<br/>正在进行的挣扎</div>
      </div></div>
    )}
  </>);
}
