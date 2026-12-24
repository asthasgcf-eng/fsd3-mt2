import { NavLink } from "react-router-dom";

const links = [
  { to: "/", label: "Overview", end: true },
  { to: "/events", label: "Events" },
  { to: "/registrations", label: "Registrations" },
];

export default function Navbar() {
  return (
    <header className="topbar">
      <div className="topbar-inner">
        <NavLink className="brand" to="/" aria-label="Campus Events home">
          <span className="brand-mark">C</span>
          <span>campus<span className="brand-light">/events</span></span>
        </NavLink>
        <nav className="nav-links" aria-label="Main navigation">
          {links.map(({ to, label, end }) => (
            <NavLink
              key={to}
              to={to}
              end={end}
              className={({ isActive }) => `nav-link${isActive ? " active" : ""}`}
            >
              {label}
            </NavLink>
          ))}
        </nav>
        <NavLink className="nav-cta" to="/registrations">
          <span aria-hidden="true">＋</span> Register
        </NavLink>
      </div>
    </header>
  );
}
