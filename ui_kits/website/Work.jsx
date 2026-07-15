// Work.jsx — compact case-study grid. No gradient thumb; a small stat card instead.
const WorkCard = ({ title, blurb, stat, statLabel, tags, onOpen }) => (
  <article className="work-card" onClick={onOpen}>
    <div className="body">
      <div className="tags">
        {tags.map((t) => <span key={t} className="tag">{t}</span>)}
      </div>
      <h3>{title}</h3>
      <p>{blurb}</p>
      <div className="foot">
        <div className="stat">
          <span className="n">{stat}</span>
          <span className="l">{statLabel}</span>
        </div>
        <span className="open">
          Read case study
          <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>
        </span>
      </div>
    </div>
  </article>
);

const Work = ({ onOpen = () => {} }) => {
  const items = [
    { id: "perf",  title: "Cut a Rails app's p95 in half",    blurb: "AI-assisted profiling surfaced three hot queries. We rewrote them, added caching, shipped in a week.", stat: "52%", statLabel: "faster p95", tags: ["AI repair", "Rails"] },
    { id: "cms",   title: "Marketing site + headless CMS",    blurb: "Editable by non-devs. Ships to the edge. Core Web Vitals green on every page.",                         stat: "98",  statLabel: "PageSpeed",  tags: ["Web dev", "Sanity"] },
    { id: "tests", title: "Rescuing a stalled test suite",    blurb: "From 14 flakes and a 40-min run to zero flakes and 6 minutes. CI unblocked in a fortnight.",            stat: "0",   statLabel: "flakes",     tags: ["AI repair", "CI"] },
    { id: "api",   title: "Billing API for a fintech SaaS",   blurb: "Stripe, webhooks, audit trail. Zero production incidents since launch twelve months ago.",              stat: "0",   statLabel: "incidents",  tags: ["Web dev", "Stripe"] },
  ];
  return (
    <section className="ms-work">
      <div className="head">
        <h2>Recent work</h2>
        <a className="link" href="#" onClick={(e) => e.preventDefault()}>See all case studies →</a>
      </div>
      <div className="grid">
        {items.map((it) => <WorkCard key={it.id} {...it} onOpen={() => onOpen(it.id)} />)}
      </div>
    </section>
  );
};

Object.assign(window, { Work, WorkCard });
