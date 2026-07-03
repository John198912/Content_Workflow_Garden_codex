import "./PracticeField.css";

export default function PracticeField({ step }: { step: number }) {
  return (<>
    {step === 0 && (
      <div className="pf"><div className="pf-col pf-in">
        <div className="pf-h" style={{fontSize:38}}>一个医生</div>
        <div className="pf-xray-grid">{Array.from({length:20}).map((_,i)=><div key={i} className={`pf-xr ${i<17?"pf-xr-ok":i<19?"pf-xr-err":""}`}>{i<17?"✓":i<19?"✗":"?"}</div>)}</div>
        <div style={{fontFamily:"var(--font-body)",fontSize:20,color:"var(--text-2)",textAlign:"center"}}>看过几万张片子<br/>错的代价低，反馈快</div>
      </div></div>
    )}
    {step === 1 && (
      <div className="pf"><div className="pf-col pf-in">
        <div className="pf-h" style={{fontSize:38}}>AI接管初筛以后</div>
        <div className="pf-danger-cards">{["疑难","高风险","错不起"].map((l,i)=><div key={i} className="pf-dc"><div className="pf-dc-label">{l}</div></div>)}</div>
        <div className="pf-gone">演练场没了</div>
      </div></div>
    )}
    {step === 2 && (
      <div className="pf"><div className="pf-col pf-in">
        <div className="pf-h" style={{fontSize:38}}>一个写作者</div>
        <svg width="280" height="160" viewBox="0 0 280 160"><rect x="20" y="130" width="240" height="4" rx="2" fill="var(--rule)"/><rect x="30" y="114" width="220" height="4" rx="2" fill="var(--rule)"/><rect x="40" y="98" width="200" height="3" rx="1.5" fill="var(--rule)"/><rect x="50" y="84" width="180" height="2" rx="1" fill="var(--accent)"/><text x="140" y="65" textAnchor="middle" fontSize="16" fill="var(--accent)" fontFamily="var(--font-display-cn)" fontWeight="600">"什么值得写"</text></svg>
        <div style={{fontFamily:"var(--font-body)",fontSize:20,color:"var(--text-mute)",textAlign:"center"}}>几百篇没人看的稿子 → 判断力</div>
      </div></div>
    )}
    {step === 3 && (
      <div className="pf"><div className="pf-col pf-in">
        <div className="pf-compare">
          <div className="pf-cp"><div className="pf-cp-title">AI</div><div className="pf-cp-body">不需要<br/>反馈回路</div></div>
          <div className="pf-cp pf-cp-r"><div className="pf-cp-title">你</div><div className="pf-cp-body" style={{color:"var(--accent)"}}>靠这个<br/>机制长</div></div>
        </div>
        <div style={{fontFamily:"var(--font-body)",fontSize:20,color:"var(--text-mute)",textAlign:"center",marginTop:8}}>AI能生成80%的代码<br/>它不需要这个反馈回路<br/>但你是靠这个机制长的</div>
      </div></div>
    )}
    {step === 4 && (
      <div className="pf"><div className="pf-col pf-in">
        <div className="pf-core">不可替代性不是一个<br/>可以躲进去的技能</div>
        <div style={{fontFamily:"var(--font-body)",fontSize:22,color:"var(--text)",textAlign:"center"}}>它是一种需要持续可用的<br/>反馈环境才能维持的能力</div>
      </div></div>
    )}
    {step === 5 && (
      <div className="pf"><div className="pf-col pf-in">
        <div className="pf-h" style={{fontSize:36}}>Mollick 的选择</div>
        <div className="pf-circles">
          <div className="pf-c-big">自己写<br/>初稿<div style={{fontSize:17,fontWeight:400,marginTop:4}}>保留练习场</div></div>
          <div className="pf-c-small">AI审阅<br/>核实事实<div style={{fontSize:13,marginTop:2}}>外包验证力</div></div>
        </div>
      </div></div>
    )}
    {step === 6 && (
      <div className="pf"><div className="pf-col pf-in">
        <div style={{display:"flex",alignItems:"baseline",gap:16}}>
          <div className="pf-dash-num">128</div>
          <div style={{fontFamily:"var(--font-body)",fontSize:22,color:"var(--text-mute)"}}>个破折号<br/>→刻意减少</div>
        </div>
        <div style={{fontFamily:"var(--font-body)",fontSize:20,color:"var(--text-mute)",textAlign:"center",marginTop:8}}>"拼命想证明文本是人类写的"</div>
      </div></div>
    )}
    {step === 7 && (
      <div className="pf"><div className="pf-col pf-in">
        <div className="pf-warn">如果你不刻意保护那个<br/>"<span className="pf-warn-a">还能大量犯错并看到后果</span>"的空间</div>
        <div className="pf-warn" style={{fontSize:38,marginTop:16}}>AI会在你不注意的时候<br/>把它填平</div>
        <div style={{fontFamily:"var(--font-body)",fontSize:24,color:"var(--text-mute)"}}>不是恶意。是快。</div>
      </div></div>
    )}
  </>);
}
