import "./SeaLevel.css";

export default function SeaLevel({ step }: { step: number }) {
  const SeaScene = ({level,skills}:{level:number;skills:{name:string;left:number;top:number}[]}) => (
    <div className="sl-sea-wrap">
      <div className="sl-sea-fill" style={{height:level}}/>
      <div className="sl-sea-line" style={{bottom:level}}/>
      {skills.map((s,i)=><div key={i} className={`sl-skill ${s.top<level+20?"sl-skill-sub":""}`} style={{left:s.left,top:s.top}}>{s.name}</div>)}
    </div>
  );
  return (<>
    {step === 0 && (
      <div className="sl"><div className="sl-col sl-in">
        <div className="sl-h" style={{fontSize:40,fontWeight:400,fontStyle:"italic"}}>Alex Imas："If a human<br/>is not a horse."</div>
        <div style={{fontFamily:"var(--font-body)",fontSize:22,color:"var(--text-2)",textAlign:"center"}}>承认有些事不在你手里<br/>是把力气花在真正握得住的地方<br/><span style={{color:"var(--accent)",fontWeight:500}}>不是愧疚自己不够努力</span></div>
      </div></div>
    )}
    {step === 1 && (
      <div className="sl"><div className="sl-col sl-in">
        <div className="sl-h">AI不是对手——<br/>它是你身后<span className="sl-accent">不断上升的海平面</span></div>
        <SeaScene level={260} skills={[{name:"编程",left:60,top:300},{name:"研究设计",left:280,top:210},{name:"翻译",left:480,top:320}]}/>
      </div></div>
    )}
    {step === 2 && (
      <div className="sl"><div className="sl-col sl-in">
        <div className="sl-h">你不需要<br/><span className="sl-accent">游得比海快</span></div>
        <div style={{fontFamily:"var(--font-body)",fontSize:22,color:"var(--text-mute)"}}>没有人能游得比海快</div>
        <div className="sl-h" style={{fontSize:44}}>你需要的是<br/><span className="sl-accent">找到不会沉的东西</span></div>
      </div></div>
    )}
    {step === 3 && (
      <div className="sl"><div className="sl-col sl-in">
        <div className="sl-h" style={{fontSize:42}}>有些东西天然浮在水上</div>
        <div className="sl-float-demo" style={{marginTop:8}}>
          <div className="sl-f-item"><div className="sl-f-block sl-f-sink">技术壁垒</div><div style={{fontSize:15,color:"var(--text-mute)",marginTop:6}}>会被海平面追上</div></div>
          <div style={{fontSize:36,color:"var(--accent)",alignSelf:"center"}}>VS</div>
          <div className="sl-f-item"><div className="sl-f-block sl-f-float">人类偏好</div><div style={{fontSize:15,color:"var(--text-mute)",marginTop:6}}>另一个人在做这件事</div></div>
        </div>
      </div></div>
    )}
    {step === 4 && (
      <div className="sl"><div className="sl-col sl-in">
        <div className="sl-strike" style={{fontSize:40}}>"找到你的不可替代性，守住它"</div>
        <div className="sl-h" style={{color:"var(--accent)",marginTop:16}}>但还有一个<br/>更麻烦的问题</div>
      </div></div>
    )}
    {step === 5 && (
      <div className="sl"><div className="sl-col sl-in">
        <div className="sl-h" style={{color:"var(--accent)",fontSize:48}}>你在用什么练习场<br/>维持它？</div>
        <div style={{display:"flex",gap:40,alignItems:"center",marginTop:8}}>
          <div style={{textAlign:"center"}}><div style={{fontSize:60}}>🏦</div><div style={{fontSize:28,fontWeight:600,color:"var(--text)"}}>存量</div><div style={{fontSize:16,color:"var(--text-mute)"}}>上课·读书·存进账户</div></div>
          <div style={{fontSize:36,color:"var(--text-faint)"}}>≠</div>
          <div style={{textAlign:"center",border:"2px solid var(--accent)",padding:"16px 28px"}}><div style={{fontSize:60}}>🌊</div><div style={{fontSize:28,fontWeight:600,color:"var(--accent)"}}>流量</div><div style={{fontSize:16,color:"var(--accent)"}}>需要持续反馈环境</div></div>
        </div>
      </div></div>
    )}
    {step === 6 && (
      <div className="sl"><div className="sl-col sl-in">
        <div className="sl-h" style={{fontSize:40}}>判断力是流量<br/>需要持续的反馈环境</div>
        <div style={{fontFamily:"var(--font-body)",fontSize:24,color:"var(--accent)",fontWeight:600}}>这就是AI抽走的最隐蔽的东西</div>
      </div></div>
    )}
    {step === 7 && (
      <div className="sl"><div className="sl-col sl-in">
        <div className="sl-h" style={{fontSize:36}}>AI把人推到<br/>高风险 · 低频次 · 慢反馈</div>
        <div className="sl-triangle" style={{marginTop:8}}>
          <div className="sl-tri">低成本</div>
          <div className="sl-tri">高频次</div>
          <div className="sl-tri">快反馈</div>
        </div>
        <div style={{fontFamily:"var(--font-display-cn)",fontSize:30,fontWeight:600,color:"var(--accent)"}}>← 廉价试错场 →</div>
      </div></div>
    )}
  </>);
}
