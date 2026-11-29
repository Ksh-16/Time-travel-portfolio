import { useState } from "react";
import { NavLink } from "react-router-dom";
import ThemeToggle from "./ThemeToggle";

const links = [
  { to: "/", label: "Dashboard" },
  { to: "/about", label: "About" },
  { to: "/certifications", label: "Certifications" },
  { to: "/experience", label: "Experience" },
  { to: "/projects", label: "Projects" },
  { to: "/contact", label: "Contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="navbar" aria-label="Main navigation">
      <NavLink to="/" className="brand" onClick={() => setOpen(false)}>
        Kanishka<span className="brand-period">.</span>
      </NavLink>
      <ul id="site-navigation" className={`navbar-links${open ? " open" : ""}`}>
        {links.map((link) => (
          <li key={link.to}>
            <NavLink
              to={link.to}
              end={link.to === "/"}
              className={({ isActive }) => `link${isActive ? " active" : ""}`}
              onClick={() => setOpen(false)}
            >
              {link.label}
            </NavLink>
          </li>
        ))}
      </ul>
      <div className="nav-actions">
        <ThemeToggle />
        <button
          className="menu-toggle"
          type="button"
          aria-controls="site-navigation"
          aria-label={open ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={open}
          onClick={() => setOpen((value) => !value)}
        >
          <span>{open ? "Close" : "Menu"}</span>
          <span className="menu-icon" aria-hidden="true">{open ? "−" : "+"}</span>
        </button>
      </div>
    </nav>
  );
}
