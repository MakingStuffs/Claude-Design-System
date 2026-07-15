// Process.jsx, Testimonial.jsx, ContactForm.jsx, Footer.jsx

const Process = () => {
  const steps = [
    { n: "01", t: "Discover", b: "We ask real questions, read the code, look at the data. The goal is a shared, honest picture of where you are." },
    { n: "02", t: "Decide",   b: "A short written plan with plain-English trade-offs, costs, and a recommendation. You know what you're buying before we start." },
    { n: "03", t: "Deliver",  b: "Weekly demos, working software every Friday, and a calm hand-off. We stay on for as long as you want us to." },
  ];
  return (
    <section className="ms-process">
      <div className="head"><h2>How we work</h2><p>Discover. Decide. Deliver. That's it.</p></div>
      <ol className="steps three">
        {steps.map((s) => (
          <li key={s.n}>
            <span className="num">{s.n}</span>
            <h4>{s.t}</h4>
            <p>{s.b}</p>
          </li>
        ))}
      </ol>
    </section>
  );
};

const Testimonial = () => (
  <section className="ms-quote">
    <blockquote>
      <svg className="mark" viewBox="0 0 24 24" width="30" height="30" fill="#4DCF7D"><path d="M9 7H5a2 2 0 0 0-2 2v4a2 2 0 0 0 2 2h2v2a2 2 0 0 1-2 2H4v2h1a4 4 0 0 0 4-4zm10 0h-4a2 2 0 0 0-2 2v4a2 2 0 0 0 2 2h2v2a2 2 0 0 1-2 2h-1v2h1a4 4 0 0 0 4-4z"/></svg>
      <p>They told us what wasn't working, and then fixed it. No jargon, no drama. The thing just runs now.</p>
      <footer>
        <div className="avatar">SH</div>
        <div>
          <div className="name">Sarah Hopper</div>
          <div className="role">CTO · Northfield Logistics</div>
        </div>
      </footer>
    </blockquote>
  </section>
);

const ContactForm = ({ onSubmit = () => {} }) => {
  const [submitted, setSubmitted] = React.useState(false);
  const [form, setForm] = React.useState({ name: "", email: "", msg: "" });
  const submit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    onSubmit(form);
  };
  if (submitted) return (
    <section className="ms-contact">
      <div className="panel ok">
        <h2>Thanks — we'll reply today.</h2>
        <p>We read every enquiry ourselves. Expect a proper human within one working day.</p>
      </div>
    </section>
  );
  return (
    <section className="ms-contact">
      <div className="panel">
        <div className="col-copy">
          <h2>Let's talk about what you need.</h2>
          <p>Tell us a little about the project. No forms-triage — this goes to a person.</p>
          <ul className="bullets">
            <li><Check/> One working day reply</li>
            <li><Check/> Free scoping call</li>
            <li><Check/> UK-based team, GMT hours</li>
          </ul>
        </div>
        <form className="col-form" onSubmit={submit}>
          <label>Name<input required value={form.name} onChange={(e) => setForm({...form, name: e.target.value})} placeholder="Your name"/></label>
          <label>Email<input required type="email" value={form.email} onChange={(e) => setForm({...form, email: e.target.value})} placeholder="you@company.co.uk"/></label>
          <label>What are you trying to do?<textarea rows="4" value={form.msg} onChange={(e) => setForm({...form, msg: e.target.value})} placeholder="A sentence is fine. We'll ask the right follow-ups."/></label>
          <button className="btn primary" type="submit">Send enquiry</button>
        </form>
      </div>
    </section>
  );
};

const Check = () => (
  <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="#16A349" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
);

const Footer = () => (
  <footer className="ms-footer">
    <div className="top">
      <div className="brand">
        <img src="../../assets/logo-square-dark.png" alt=""/>
        <div>
          <b>Making Stuffs</b>
          <p>Honest technical advice. Reliable delivery. Based in the UK.</p>
        </div>
      </div>
      <div className="col"><h5>Work</h5><a>Case studies</a><a>Services</a><a>Process</a></div>
      <div className="col"><h5>Company</h5><a>About</a><a>Journal</a><a>Careers</a></div>
      <div className="col"><h5>Contact</h5><a>hello@making.stuffs</a><a>LinkedIn</a><a>GitHub</a></div>
    </div>
    <div className="sub">
      <span>© 2026 Making Stuffs Ltd · Registered in England</span>
      <span>Made with calm confidence.</span>
    </div>
  </footer>
);

Object.assign(window, { Process, Testimonial, ContactForm, Footer, Check });
