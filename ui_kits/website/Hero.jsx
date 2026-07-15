// Hero.jsx — signature hero with animated background
const AnimatedBg = () => {
  const sqs = [
    { w: 140, t: 12, l: "6%", dur: 22, delay: 0, c: "#BBF7D0" },
    { w: 80, t: 60, l: "22%", dur: 25, delay: 2, c: "#A7F3D0" },
    { w: 110, t: 30, l: "70%", dur: 24, delay: 1, c: "#99F6E4" },
    { w: 60, t: 75, l: "86%", dur: 21, delay: 3, c: "#DCFCE7" },
    { w: 90, t: 80, l: "48%", dur: 23, delay: 0.5, c: "#BBF7D0" },
    { w: 50, t: 8, l: "55%", dur: 20, delay: 4, c: "#A7F3D0" },
  ];
  return (
    <div className="ms-anim">
      {sqs.map((s, i) => (
        <div key={i} className="sq" style={{
          width: s.w, height: s.w, top: s.t + "%", left: s.l,
          background: s.c,
          animationDuration: s.dur + "s",
          animationDelay: s.delay + "s",
        }} />
      ))}
    </div>
  );
};

const Hero = ({ onCTA = () => {} }) => (
  <section className="ms-hero">
    <AnimatedBg />
    <div className="inner">
      <div className="eyebrow">Web development · AI code repair</div>
      <h1>Honest technical advice.<br/><span className="accent">Software that runs.</span></h1>
      <p className="lede">
        We build modern web products and rescue tired ones — pairing experienced engineers with AI tooling to repair, refactor, and optimise code other agencies would rewrite from scratch.
      </p>
      <div className="actions">
        <button className="btn primary" onClick={onCTA}>Start a project</button>
        <button className="btn ghost" onClick={() => onCTA("work")}>See recent work</button>
      </div>
      <div className="trust">
        <span className="dot" /> Available for new work · April 2026
      </div>
    </div>
  </section>
);

Object.assign(window, { Hero, AnimatedBg });
