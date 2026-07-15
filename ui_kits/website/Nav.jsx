// Nav.jsx — Making Stuffs fixed top nav
const Nav = ({ active = "Work", onNavigate = () => {} }) => {
  const links = ["Work", "Services", "About", "Journal"];
  return (
    <nav className="ms-nav">
      <a className="brand" href="#" onClick={(e) => { e.preventDefault(); onNavigate("Home"); }}>
        <img src="../../assets/logo-square-dark.png" alt="" />
        <span>Making Stuffs</span>
      </a>
      <div className="links">
        {links.map((l) => (
          <a key={l}
             className={"link" + (active === l ? " active" : "")}
             href="#"
             onClick={(e) => { e.preventDefault(); onNavigate(l); }}>{l}</a>
        ))}
      </div>
      <button className="cta" onClick={() => onNavigate("Contact")}>Start a project</button>
    </nav>
  );
};

Object.assign(window, { Nav });
