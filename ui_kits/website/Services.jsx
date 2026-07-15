// Services.jsx — two-service focus: Web development · AI code repair & optimisation
const SvcIcon = ({ kind }) => {
  const common = { viewBox: "0 0 24 24", width: 30, height: 30, fill: "none",
                   stroke: "currentColor", strokeWidth: 2,
                   strokeLinecap: "round", strokeLinejoin: "round" };
  if (kind === "web") return (
    // code brackets — web development
    <svg {...common}><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/><line x1="14" y1="4" x2="10" y2="20"/></svg>
  );
  // AI repair/optimise — CPU with spark
  return (
    <svg {...common}><rect x="4" y="4" width="16" height="16" rx="2"/><rect x="9" y="9" width="6" height="6"/><line x1="9" y1="2" x2="9" y2="4"/><line x1="15" y1="2" x2="15" y2="4"/><line x1="9" y1="20" x2="9" y2="22"/><line x1="15" y1="20" x2="15" y2="22"/><line x1="20" y1="9" x2="22" y2="9"/><line x1="20" y1="15" x2="22" y2="15"/><line x1="2" y1="9" x2="4" y2="9"/><line x1="2" y1="15" x2="4" y2="15"/></svg>
  );
};

const Services = () => {
  const items = [
    {
      k: "web",
      title: "Web development",
      body: "Custom websites and web apps that are fast, maintainable, and built to last. Next.js, TypeScript, sensible databases, proper tests.",
      points: ["Marketing sites & CMS", "Web apps & dashboards", "APIs & integrations"],
    },
    {
      k: "ai",
      title: "AI code repair & optimisation",
      body: "Inherited a slow or fragile codebase? We pair human engineers with AI tooling to diagnose, patch, and speed it up — without a risky rewrite.",
      points: ["Performance audits", "Legacy refactors", "Test & CI rescue"],
    },
  ];
  return (
    <section className="ms-svc">
      <div className="head">
        <h2>What we do, plainly</h2>
        <p>Two things, done properly.</p>
      </div>
      <div className="grid two">
        {items.map((it) => (
          <article key={it.k} className="svc-card">
            <div className="ic"><SvcIcon kind={it.k} /></div>
            <h3>{it.title}</h3>
            <p>{it.body}</p>
            <ul className="checks">
              {it.points.map((p) => (
                <li key={p}>
                  <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="#16A349" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
                  {p}
                </li>
              ))}
            </ul>
            <a className="more" href="#">Learn more
              <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>
            </a>
          </article>
        ))}
      </div>
    </section>
  );
};

Object.assign(window, { Services });
