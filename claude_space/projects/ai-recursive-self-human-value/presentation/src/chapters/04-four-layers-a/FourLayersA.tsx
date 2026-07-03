import "./FourLayersA.css";

const Pyramid = ({ active }: { active: number }) => {
  const layers = ["经济", "叙事", "基础设施", "能力"];
  return <div className="fla-pyramid">{layers.map((l,i)=><div key={l} className="fla-p-row"><div className={`fla-p-cell ${i>=active?"fla-p-on":""}`}>{l}</div></div>)}</div>;
};

export default function FourLayersA({ step }: { step: number }) {
  return (<>
    {step === 0 && (
      <div className="fla"><div className="fla-col fla-in">
        <div className="fla-h" style={{fontSize:40}}>五件事不是五篇独立文章</div>
        <div className="fla-answer" style={{fontSize:56}}>一套审计工具</div>
        <div style={{fontFamily:"var(--font-body)",fontSize:20,color:"var(--text-mute)",textAlign:"center"}}>专门针对"我已经有了答案"的人</div>
      </div></div>
    )}
    {step === 1 && (
      <div className="fla"><div className="fla-col fla-in">
        <div className="fla-h">拐点到了吗？</div>
        <div style={{display:"flex",gap:40,marginTop:8}}>
          <span className="fla-strike">到了</span>
          <span className="fla-strike">没到</span>
        </div>
        <div className="fla-answer" style={{marginTop:8}}>拆开看</div>
      </div></div>
    )}
    {step === 2 && (
      <div className="fla"><div className="fla-col fla-in">
        <Pyramid active={3}/>
        <div className="fla-layer" style={{marginTop:12}}>
          <div className="fla-lt">能力层面</div>
          <div className="fla-lb">自动化在加速<br/>自主化还没到</div>
          <div style={{fontFamily:"var(--font-body)",fontSize:18,color:"var(--text-mute)",textAlign:"center"}}>
            代码生成 ✅ 审查调试 ✅ 实验执行 ✅<br/>
            <span style={{color:"#c0392b"}}>目标选择 ❓ 判断力仍有巨大差距</span>
          </div>
        </div>
      </div></div>
    )}
    {step === 3 && (
      <div className="fla"><div className="fla-col fla-in">
        <div className="fla-h" style={{fontSize:40}}>你的收入站在哪一侧？</div>
        <div className="fla-arrow-line" style={{marginTop:20}}>
          <div className="fla-al-side">能写代码</div>
          <div className="fla-al-arr">→</div>
          <div className="fla-al-side">能决定<br/>写什么代码</div>
        </div>
        <div style={{marginTop:12}}>
          <svg width="480" height="40" viewBox="0 0 480 40">
            <line x1="20" y1="20" x2="460" y2="20" stroke="var(--rule)" strokeWidth="2"/>
            <circle cx="80" cy="20" r="8" fill="var(--text-mute)"/>
            <circle cx="240" cy="20" r="8" fill="var(--text)"/>
            <circle cx="400" cy="20" r="10" fill="var(--accent)"/>
            <text x="80" y="36" textAnchor="middle" fontSize="12" fill="var(--text-mute)" fontFamily="var(--font-body)">写代码</text>
            <text x="240" y="36" textAnchor="middle" fontSize="12" fill="var(--text)" fontFamily="var(--font-body)">决定写什么</text>
            <text x="400" y="36" textAnchor="middle" fontSize="12" fill="var(--accent)" fontFamily="var(--font-body)">值不值得做</text>
          </svg>
        </div>
      </div></div>
    )}
    {step === 4 && (
      <div className="fla"><div className="fla-col fla-in">
        <div className="fla-h" style={{fontSize:38}}>"决定写什么"分两层</div>
        <div className="fla-two-col" style={{marginTop:8}}>
          <div className="fla-tc-item" style={{borderColor:"var(--text-faint)"}}>
            <div className="fla-tc-num" style={{color:"var(--text-faint)"}}>①</div>
            <div className="fla-tc-label">模式识别</div>
            <div className="fla-tc-sub">技术选型判断<br/>AI 可以逼近</div>
          </div>
          <div style={{fontSize:36,color:"var(--text-faint)"}}>VS</div>
          <div className="fla-tc-item" style={{borderColor:"var(--accent)",background:"var(--accent-soft)"}}>
            <div className="fla-tc-num" style={{color:"var(--accent)"}}>②</div>
            <div className="fla-tc-label" style={{color:"var(--accent)"}}>价值权衡</div>
            <div className="fla-tc-sub">"值不值得做"<br/><span style={{color:"var(--accent)",fontWeight:600}}>真正的鸿沟</span></div>
          </div>
        </div>
      </div></div>
    )}
    {step === 5 && (
      <div className="fla"><div className="fla-col fla-in">
        <Pyramid active={2}/>
        <div className="fla-layer" style={{marginTop:12}}>
          <div className="fla-lt">基础设施层面 · 拐点已到</div>
          <div className="fla-big-num">57.5%</div>
          <div className="fla-lb" style={{fontSize:30}}>机器流量首超人类<br/>AI正在变成信息的中介层</div>
        </div>
      </div></div>
    )}
  </>);
}
