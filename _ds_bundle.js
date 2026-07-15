/* @ds-bundle: {"format":4,"namespace":"MakingStuffsDesignSystem_4ff76f","components":[],"sourceHashes":{"ui_kits/website/Hero.jsx":"49990a731266","ui_kits/website/Nav.jsx":"cac1d32f31ea","ui_kits/website/Sections.jsx":"57edc98d3401","ui_kits/website/Services.jsx":"e8172e430b1c","ui_kits/website/Work.jsx":"e2fafe0ca54b"},"inlinedExternals":[],"unexposedExports":[]} */

(() => {

const __ds_ns = (window.MakingStuffsDesignSystem_4ff76f = window.MakingStuffsDesignSystem_4ff76f || {});

const __ds_scope = {};

(__ds_ns.__errors = __ds_ns.__errors || []);

// ui_kits/website/Hero.jsx
try { (() => {
// Hero.jsx — signature hero with animated background
const AnimatedBg = () => {
  const sqs = [{
    w: 140,
    t: 12,
    l: "6%",
    dur: 22,
    delay: 0,
    c: "#BBF7D0"
  }, {
    w: 80,
    t: 60,
    l: "22%",
    dur: 25,
    delay: 2,
    c: "#A7F3D0"
  }, {
    w: 110,
    t: 30,
    l: "70%",
    dur: 24,
    delay: 1,
    c: "#99F6E4"
  }, {
    w: 60,
    t: 75,
    l: "86%",
    dur: 21,
    delay: 3,
    c: "#DCFCE7"
  }, {
    w: 90,
    t: 80,
    l: "48%",
    dur: 23,
    delay: 0.5,
    c: "#BBF7D0"
  }, {
    w: 50,
    t: 8,
    l: "55%",
    dur: 20,
    delay: 4,
    c: "#A7F3D0"
  }];
  return /*#__PURE__*/React.createElement("div", {
    className: "ms-anim"
  }, sqs.map((s, i) => /*#__PURE__*/React.createElement("div", {
    key: i,
    className: "sq",
    style: {
      width: s.w,
      height: s.w,
      top: s.t + "%",
      left: s.l,
      background: s.c,
      animationDuration: s.dur + "s",
      animationDelay: s.delay + "s"
    }
  })));
};
const Hero = ({
  onCTA = () => {}
}) => /*#__PURE__*/React.createElement("section", {
  className: "ms-hero"
}, /*#__PURE__*/React.createElement(AnimatedBg, null), /*#__PURE__*/React.createElement("div", {
  className: "inner"
}, /*#__PURE__*/React.createElement("div", {
  className: "eyebrow"
}, "Web development \xB7 AI code repair"), /*#__PURE__*/React.createElement("h1", null, "Honest technical advice.", /*#__PURE__*/React.createElement("br", null), /*#__PURE__*/React.createElement("span", {
  className: "accent"
}, "Software that runs.")), /*#__PURE__*/React.createElement("p", {
  className: "lede"
}, "We build modern web products and rescue tired ones \u2014 pairing experienced engineers with AI tooling to repair, refactor, and optimise code other agencies would rewrite from scratch."), /*#__PURE__*/React.createElement("div", {
  className: "actions"
}, /*#__PURE__*/React.createElement("button", {
  className: "btn primary",
  onClick: onCTA
}, "Start a project"), /*#__PURE__*/React.createElement("button", {
  className: "btn ghost",
  onClick: () => onCTA("work")
}, "See recent work")), /*#__PURE__*/React.createElement("div", {
  className: "trust"
}, /*#__PURE__*/React.createElement("span", {
  className: "dot"
}), " Available for new work \xB7 April 2026")));
Object.assign(window, {
  Hero,
  AnimatedBg
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/website/Hero.jsx", error: String((e && e.message) || e) }); }

// ui_kits/website/Nav.jsx
try { (() => {
// Nav.jsx — Making Stuffs fixed top nav
const Nav = ({
  active = "Work",
  onNavigate = () => {}
}) => {
  const links = ["Work", "Services", "About", "Journal"];
  return /*#__PURE__*/React.createElement("nav", {
    className: "ms-nav"
  }, /*#__PURE__*/React.createElement("a", {
    className: "brand",
    href: "#",
    onClick: e => {
      e.preventDefault();
      onNavigate("Home");
    }
  }, /*#__PURE__*/React.createElement("img", {
    src: "../../assets/logo-square-dark.png",
    alt: ""
  }), /*#__PURE__*/React.createElement("span", null, "Making Stuffs")), /*#__PURE__*/React.createElement("div", {
    className: "links"
  }, links.map(l => /*#__PURE__*/React.createElement("a", {
    key: l,
    className: "link" + (active === l ? " active" : ""),
    href: "#",
    onClick: e => {
      e.preventDefault();
      onNavigate(l);
    }
  }, l))), /*#__PURE__*/React.createElement("button", {
    className: "cta",
    onClick: () => onNavigate("Contact")
  }, "Start a project"));
};
Object.assign(window, {
  Nav
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/website/Nav.jsx", error: String((e && e.message) || e) }); }

// ui_kits/website/Sections.jsx
try { (() => {
// Process.jsx, Testimonial.jsx, ContactForm.jsx, Footer.jsx

const Process = () => {
  const steps = [{
    n: "01",
    t: "Discover",
    b: "We ask real questions, read the code, look at the data. The goal is a shared, honest picture of where you are."
  }, {
    n: "02",
    t: "Decide",
    b: "A short written plan with plain-English trade-offs, costs, and a recommendation. You know what you're buying before we start."
  }, {
    n: "03",
    t: "Deliver",
    b: "Weekly demos, working software every Friday, and a calm hand-off. We stay on for as long as you want us to."
  }];
  return /*#__PURE__*/React.createElement("section", {
    className: "ms-process"
  }, /*#__PURE__*/React.createElement("div", {
    className: "head"
  }, /*#__PURE__*/React.createElement("h2", null, "How we work"), /*#__PURE__*/React.createElement("p", null, "Discover. Decide. Deliver. That's it.")), /*#__PURE__*/React.createElement("ol", {
    className: "steps three"
  }, steps.map(s => /*#__PURE__*/React.createElement("li", {
    key: s.n
  }, /*#__PURE__*/React.createElement("span", {
    className: "num"
  }, s.n), /*#__PURE__*/React.createElement("h4", null, s.t), /*#__PURE__*/React.createElement("p", null, s.b)))));
};
const Testimonial = () => /*#__PURE__*/React.createElement("section", {
  className: "ms-quote"
}, /*#__PURE__*/React.createElement("blockquote", null, /*#__PURE__*/React.createElement("svg", {
  className: "mark",
  viewBox: "0 0 24 24",
  width: "30",
  height: "30",
  fill: "#4DCF7D"
}, /*#__PURE__*/React.createElement("path", {
  d: "M9 7H5a2 2 0 0 0-2 2v4a2 2 0 0 0 2 2h2v2a2 2 0 0 1-2 2H4v2h1a4 4 0 0 0 4-4zm10 0h-4a2 2 0 0 0-2 2v4a2 2 0 0 0 2 2h2v2a2 2 0 0 1-2 2h-1v2h1a4 4 0 0 0 4-4z"
})), /*#__PURE__*/React.createElement("p", null, "They told us what wasn't working, and then fixed it. No jargon, no drama. The thing just runs now."), /*#__PURE__*/React.createElement("footer", null, /*#__PURE__*/React.createElement("div", {
  className: "avatar"
}, "SH"), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
  className: "name"
}, "Sarah Hopper"), /*#__PURE__*/React.createElement("div", {
  className: "role"
}, "CTO \xB7 Northfield Logistics")))));
const ContactForm = ({
  onSubmit = () => {}
}) => {
  const [submitted, setSubmitted] = React.useState(false);
  const [form, setForm] = React.useState({
    name: "",
    email: "",
    msg: ""
  });
  const submit = e => {
    e.preventDefault();
    setSubmitted(true);
    onSubmit(form);
  };
  if (submitted) return /*#__PURE__*/React.createElement("section", {
    className: "ms-contact"
  }, /*#__PURE__*/React.createElement("div", {
    className: "panel ok"
  }, /*#__PURE__*/React.createElement("h2", null, "Thanks \u2014 we'll reply today."), /*#__PURE__*/React.createElement("p", null, "We read every enquiry ourselves. Expect a proper human within one working day.")));
  return /*#__PURE__*/React.createElement("section", {
    className: "ms-contact"
  }, /*#__PURE__*/React.createElement("div", {
    className: "panel"
  }, /*#__PURE__*/React.createElement("div", {
    className: "col-copy"
  }, /*#__PURE__*/React.createElement("h2", null, "Let's talk about what you need."), /*#__PURE__*/React.createElement("p", null, "Tell us a little about the project. No forms-triage \u2014 this goes to a person."), /*#__PURE__*/React.createElement("ul", {
    className: "bullets"
  }, /*#__PURE__*/React.createElement("li", null, /*#__PURE__*/React.createElement(Check, null), " One working day reply"), /*#__PURE__*/React.createElement("li", null, /*#__PURE__*/React.createElement(Check, null), " Free scoping call"), /*#__PURE__*/React.createElement("li", null, /*#__PURE__*/React.createElement(Check, null), " UK-based team, GMT hours"))), /*#__PURE__*/React.createElement("form", {
    className: "col-form",
    onSubmit: submit
  }, /*#__PURE__*/React.createElement("label", null, "Name", /*#__PURE__*/React.createElement("input", {
    required: true,
    value: form.name,
    onChange: e => setForm({
      ...form,
      name: e.target.value
    }),
    placeholder: "Your name"
  })), /*#__PURE__*/React.createElement("label", null, "Email", /*#__PURE__*/React.createElement("input", {
    required: true,
    type: "email",
    value: form.email,
    onChange: e => setForm({
      ...form,
      email: e.target.value
    }),
    placeholder: "you@company.co.uk"
  })), /*#__PURE__*/React.createElement("label", null, "What are you trying to do?", /*#__PURE__*/React.createElement("textarea", {
    rows: "4",
    value: form.msg,
    onChange: e => setForm({
      ...form,
      msg: e.target.value
    }),
    placeholder: "A sentence is fine. We'll ask the right follow-ups."
  })), /*#__PURE__*/React.createElement("button", {
    className: "btn primary",
    type: "submit"
  }, "Send enquiry"))));
};
const Check = () => /*#__PURE__*/React.createElement("svg", {
  viewBox: "0 0 24 24",
  width: "18",
  height: "18",
  fill: "none",
  stroke: "#16A349",
  strokeWidth: "2.5",
  strokeLinecap: "round",
  strokeLinejoin: "round"
}, /*#__PURE__*/React.createElement("polyline", {
  points: "20 6 9 17 4 12"
}));
const Footer = () => /*#__PURE__*/React.createElement("footer", {
  className: "ms-footer"
}, /*#__PURE__*/React.createElement("div", {
  className: "top"
}, /*#__PURE__*/React.createElement("div", {
  className: "brand"
}, /*#__PURE__*/React.createElement("img", {
  src: "../../assets/logo-square-dark.png",
  alt: ""
}), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("b", null, "Making Stuffs"), /*#__PURE__*/React.createElement("p", null, "Honest technical advice. Reliable delivery. Based in the UK."))), /*#__PURE__*/React.createElement("div", {
  className: "col"
}, /*#__PURE__*/React.createElement("h5", null, "Work"), /*#__PURE__*/React.createElement("a", null, "Case studies"), /*#__PURE__*/React.createElement("a", null, "Services"), /*#__PURE__*/React.createElement("a", null, "Process")), /*#__PURE__*/React.createElement("div", {
  className: "col"
}, /*#__PURE__*/React.createElement("h5", null, "Company"), /*#__PURE__*/React.createElement("a", null, "About"), /*#__PURE__*/React.createElement("a", null, "Journal"), /*#__PURE__*/React.createElement("a", null, "Careers")), /*#__PURE__*/React.createElement("div", {
  className: "col"
}, /*#__PURE__*/React.createElement("h5", null, "Contact"), /*#__PURE__*/React.createElement("a", null, "hello@making.stuffs"), /*#__PURE__*/React.createElement("a", null, "LinkedIn"), /*#__PURE__*/React.createElement("a", null, "GitHub"))), /*#__PURE__*/React.createElement("div", {
  className: "sub"
}, /*#__PURE__*/React.createElement("span", null, "\xA9 2026 Making Stuffs Ltd \xB7 Registered in England"), /*#__PURE__*/React.createElement("span", null, "Made with calm confidence.")));
Object.assign(window, {
  Process,
  Testimonial,
  ContactForm,
  Footer,
  Check
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/website/Sections.jsx", error: String((e && e.message) || e) }); }

// ui_kits/website/Services.jsx
try { (() => {
// Services.jsx — two-service focus: Web development · AI code repair & optimisation
const SvcIcon = ({
  kind
}) => {
  const common = {
    viewBox: "0 0 24 24",
    width: 30,
    height: 30,
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 2,
    strokeLinecap: "round",
    strokeLinejoin: "round"
  };
  if (kind === "web") return (
    /*#__PURE__*/
    // code brackets — web development
    React.createElement("svg", common, /*#__PURE__*/React.createElement("polyline", {
      points: "16 18 22 12 16 6"
    }), /*#__PURE__*/React.createElement("polyline", {
      points: "8 6 2 12 8 18"
    }), /*#__PURE__*/React.createElement("line", {
      x1: "14",
      y1: "4",
      x2: "10",
      y2: "20"
    }))
  );
  // AI repair/optimise — CPU with spark
  return /*#__PURE__*/React.createElement("svg", common, /*#__PURE__*/React.createElement("rect", {
    x: "4",
    y: "4",
    width: "16",
    height: "16",
    rx: "2"
  }), /*#__PURE__*/React.createElement("rect", {
    x: "9",
    y: "9",
    width: "6",
    height: "6"
  }), /*#__PURE__*/React.createElement("line", {
    x1: "9",
    y1: "2",
    x2: "9",
    y2: "4"
  }), /*#__PURE__*/React.createElement("line", {
    x1: "15",
    y1: "2",
    x2: "15",
    y2: "4"
  }), /*#__PURE__*/React.createElement("line", {
    x1: "9",
    y1: "20",
    x2: "9",
    y2: "22"
  }), /*#__PURE__*/React.createElement("line", {
    x1: "15",
    y1: "20",
    x2: "15",
    y2: "22"
  }), /*#__PURE__*/React.createElement("line", {
    x1: "20",
    y1: "9",
    x2: "22",
    y2: "9"
  }), /*#__PURE__*/React.createElement("line", {
    x1: "20",
    y1: "15",
    x2: "22",
    y2: "15"
  }), /*#__PURE__*/React.createElement("line", {
    x1: "2",
    y1: "9",
    x2: "4",
    y2: "9"
  }), /*#__PURE__*/React.createElement("line", {
    x1: "2",
    y1: "15",
    x2: "4",
    y2: "15"
  }));
};
const Services = () => {
  const items = [{
    k: "web",
    title: "Web development",
    body: "Custom websites and web apps that are fast, maintainable, and built to last. Next.js, TypeScript, sensible databases, proper tests.",
    points: ["Marketing sites & CMS", "Web apps & dashboards", "APIs & integrations"]
  }, {
    k: "ai",
    title: "AI code repair & optimisation",
    body: "Inherited a slow or fragile codebase? We pair human engineers with AI tooling to diagnose, patch, and speed it up — without a risky rewrite.",
    points: ["Performance audits", "Legacy refactors", "Test & CI rescue"]
  }];
  return /*#__PURE__*/React.createElement("section", {
    className: "ms-svc"
  }, /*#__PURE__*/React.createElement("div", {
    className: "head"
  }, /*#__PURE__*/React.createElement("h2", null, "What we do, plainly"), /*#__PURE__*/React.createElement("p", null, "Two things, done properly.")), /*#__PURE__*/React.createElement("div", {
    className: "grid two"
  }, items.map(it => /*#__PURE__*/React.createElement("article", {
    key: it.k,
    className: "svc-card"
  }, /*#__PURE__*/React.createElement("div", {
    className: "ic"
  }, /*#__PURE__*/React.createElement(SvcIcon, {
    kind: it.k
  })), /*#__PURE__*/React.createElement("h3", null, it.title), /*#__PURE__*/React.createElement("p", null, it.body), /*#__PURE__*/React.createElement("ul", {
    className: "checks"
  }, it.points.map(p => /*#__PURE__*/React.createElement("li", {
    key: p
  }, /*#__PURE__*/React.createElement("svg", {
    viewBox: "0 0 24 24",
    width: "16",
    height: "16",
    fill: "none",
    stroke: "#16A349",
    strokeWidth: "2.5",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  }, /*#__PURE__*/React.createElement("polyline", {
    points: "20 6 9 17 4 12"
  })), p))), /*#__PURE__*/React.createElement("a", {
    className: "more",
    href: "#"
  }, "Learn more", /*#__PURE__*/React.createElement("svg", {
    viewBox: "0 0 24 24",
    width: "14",
    height: "14",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "2.2",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  }, /*#__PURE__*/React.createElement("line", {
    x1: "5",
    y1: "12",
    x2: "19",
    y2: "12"
  }), /*#__PURE__*/React.createElement("polyline", {
    points: "12 5 19 12 12 19"
  })))))));
};
Object.assign(window, {
  Services
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/website/Services.jsx", error: String((e && e.message) || e) }); }

// ui_kits/website/Work.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
// Work.jsx — compact case-study grid. No gradient thumb; a small stat card instead.
const WorkCard = ({
  title,
  blurb,
  stat,
  statLabel,
  tags,
  onOpen
}) => /*#__PURE__*/React.createElement("article", {
  className: "work-card",
  onClick: onOpen
}, /*#__PURE__*/React.createElement("div", {
  className: "body"
}, /*#__PURE__*/React.createElement("div", {
  className: "tags"
}, tags.map(t => /*#__PURE__*/React.createElement("span", {
  key: t,
  className: "tag"
}, t))), /*#__PURE__*/React.createElement("h3", null, title), /*#__PURE__*/React.createElement("p", null, blurb), /*#__PURE__*/React.createElement("div", {
  className: "foot"
}, /*#__PURE__*/React.createElement("div", {
  className: "stat"
}, /*#__PURE__*/React.createElement("span", {
  className: "n"
}, stat), /*#__PURE__*/React.createElement("span", {
  className: "l"
}, statLabel)), /*#__PURE__*/React.createElement("span", {
  className: "open"
}, "Read case study", /*#__PURE__*/React.createElement("svg", {
  viewBox: "0 0 24 24",
  width: "14",
  height: "14",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: "2.2",
  strokeLinecap: "round",
  strokeLinejoin: "round"
}, /*#__PURE__*/React.createElement("line", {
  x1: "5",
  y1: "12",
  x2: "19",
  y2: "12"
}), /*#__PURE__*/React.createElement("polyline", {
  points: "12 5 19 12 12 19"
}))))));
const Work = ({
  onOpen = () => {}
}) => {
  const items = [{
    id: "perf",
    title: "Cut a Rails app's p95 in half",
    blurb: "AI-assisted profiling surfaced three hot queries. We rewrote them, added caching, shipped in a week.",
    stat: "52%",
    statLabel: "faster p95",
    tags: ["AI repair", "Rails"]
  }, {
    id: "cms",
    title: "Marketing site + headless CMS",
    blurb: "Editable by non-devs. Ships to the edge. Core Web Vitals green on every page.",
    stat: "98",
    statLabel: "PageSpeed",
    tags: ["Web dev", "Sanity"]
  }, {
    id: "tests",
    title: "Rescuing a stalled test suite",
    blurb: "From 14 flakes and a 40-min run to zero flakes and 6 minutes. CI unblocked in a fortnight.",
    stat: "0",
    statLabel: "flakes",
    tags: ["AI repair", "CI"]
  }, {
    id: "api",
    title: "Billing API for a fintech SaaS",
    blurb: "Stripe, webhooks, audit trail. Zero production incidents since launch twelve months ago.",
    stat: "0",
    statLabel: "incidents",
    tags: ["Web dev", "Stripe"]
  }];
  return /*#__PURE__*/React.createElement("section", {
    className: "ms-work"
  }, /*#__PURE__*/React.createElement("div", {
    className: "head"
  }, /*#__PURE__*/React.createElement("h2", null, "Recent work"), /*#__PURE__*/React.createElement("a", {
    className: "link",
    href: "#",
    onClick: e => e.preventDefault()
  }, "See all case studies \u2192")), /*#__PURE__*/React.createElement("div", {
    className: "grid"
  }, items.map(it => /*#__PURE__*/React.createElement(WorkCard, _extends({
    key: it.id
  }, it, {
    onOpen: () => onOpen(it.id)
  })))));
};
Object.assign(window, {
  Work,
  WorkCard
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/website/Work.jsx", error: String((e && e.message) || e) }); }

})();
