import "./Coldopen.css";

const events = [
  {
    date: "5.22",
    title: "OpenAI 秘密提交 S-1",
    meta: "IPO 草稿 · 9-11 月上市窗口",
    mark: "SEC FILE",
  },
  {
    date: "5.26",
    title: "Altman 悉尼当众认错",
    meta: "S-1 后第 4 天",
    mark: "WALKBACK",
  },
  {
    date: "5.28",
    title: "Anthropic H 轮融资",
    meta: "650 亿美元 · 9650 亿美元估值",
    mark: "TOP VAL",
  },
];

const leaders = [
  { name: "Sam Altman", role: "OpenAI", initials: "SA" },
  { name: "Dario Amodei", role: "Anthropic", initials: "DA" },
  { name: "Jensen Huang", role: "NVIDIA", initials: "JH" },
];

export default function Coldopen({ step }: { step: number }) {
  return (
    <div className="co-scene">
      {step === 0 && (
        <section className="co-front-page">
          <div className="co-masthead">
            <span>THE AI JOBS FILE</span>
            <b>May 2026</b>
          </div>
          <div className="co-front-grid">
            <div>
              <p className="co-kicker">SPECIAL REPORT · CAPITAL NARRATIVE</p>
              <h1>
                <span className="co-title-line">当 AI 领导者集体</span>
                <span className="co-title-red">"改口"</span>
              </h1>
              <p className="co-dek">万亿估值背后，没人告诉你的就业真相</p>
            </div>
            <aside className="co-portraits" aria-label="AI leaders silhouettes">
              {leaders.map((leader) => (
                <article key={leader.name} className="co-portrait-card">
                  <div className="co-portrait-photo">
                    <svg viewBox="0 0 120 140" role="img" aria-label={leader.name}>
                      <rect x="0" y="0" width="120" height="140" />
                      <circle cx="60" cy="42" r="24" />
                      <path d="M22 124c5-30 24-46 38-46s33 16 38 46z" />
                    </svg>
                    <b>{leader.initials}</b>
                  </div>
                  <div>
                    <strong>{leader.name}</strong>
                    <span>{leader.role}</span>
                  </div>
                </article>
              ))}
            </aside>
          </div>
        </section>
      )}

      {step === 1 && (
        <section className="co-editor-note">
          <div className="co-note-copy">
            <div className="co-note-label">反常识结论</div>
            <h2>不是他们想通了</h2>
            <p>是日历翻到了<br />该改口的那一页。</p>
            <div className="co-date-strip">
              <span>22</span>
              <i />
              <span>26</span>
              <i />
              <span>28</span>
            </div>
          </div>
          <aside className="co-calendar-board">
            <div className="co-calendar-top">MAY · 2026</div>
            <div className="co-calendar-grid">
              {Array.from({ length: 35 }).map((_, index) => {
                const day = index + 1;
                const marked = day === 22 || day === 26 || day === 28;
                return (
                  <span key={day} className={marked ? "is-marked" : ""}>
                    {day}
                  </span>
                );
              })}
            </div>
          </aside>
        </section>
      )}

      {(step === 2 || step === 3) && (
        <section className="co-case-file">
          <div className="co-case-head">
            <span>EXHIBIT A</span>
            <b>Four Days That Changed The Story</b>
          </div>
          <div className="co-timeline-rule" />
          <div className="co-events">
            {events.map((event, index) => {
              const active = step === 2 ? index < 2 : index === 2;
              return (
                <article key={event.date} className={active ? "is-active" : ""}>
                  <div className="co-event-date">{event.date}</div>
                  <div className="co-event-body">
                    <span>{event.mark}</span>
                    <h2>{event.title}</h2>
                    <p>{event.meta}</p>
                  </div>
                </article>
              );
            })}
          </div>
        </section>
      )}

      {step === 4 && (
        <section className="co-headline-stack">
          <div className="co-day-four hero-num">4</div>
          <div>
            <p className="co-kicker">S-1 提交之后</p>
            <h2>第四天</h2>
            <p className="co-dek">"叙事软化"和"IPO 临近"<br />被并排写进标题。</p>
            <div className="co-clips">
              <span>Fortune</span>
              <span>HR Executive</span>
            </div>
          </div>
        </section>
      )}

      {step === 5 && (
        <section className="co-law">
          <div className="co-law-grid">
            <span>公开市场</span>
            <b>要求</b>
            <span>重新定价</span>
            <b>迫使</b>
            <span>故事变调</span>
          </div>
          <h2>这不是阴谋论</h2>
          <p>这是商业的基本物理学：<br />当你要把公司卖给公开市场，讲故事的方式必须变。</p>
        </section>
      )}
    </div>
  );
}
