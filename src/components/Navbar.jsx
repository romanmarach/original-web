import { useEffect, useState } from "react";
import { NavLink } from "react-router-dom";
import { navLinks } from "../data/content";

function Navbar() {
  const [open, setOpen] = useState(false);
  const [stuck, setStuck] = useState(false);

  useEffect(() => {
    const onScroll = () => setStuck(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className={`masthead${stuck ? " is-stuck" : ""}${open ? " is-open" : ""}`}>
      <div className="wrap masthead__in">
        <NavLink to="/" className="mark" aria-label="Roman Marach home" onClick={() => setOpen(false)}>
          <span className="mark__glyph"><b>RM</b></span>
          {/* the wordmark is gone visually, but the name still has to be
              readable to screen readers and search engines */}
          <span className="sr-only">Roman Marach</span>
        </NavLink>

        <button
          className="burger"
          type="button"
          aria-expanded={open}
          aria-controls="primary-nav"
          aria-label="Open menu"
          onClick={() => setOpen((value) => !value)}
        >
          <span />
          <span />
        </button>

        <nav className={`nav${open ? " is-open" : ""}`} id="primary-nav" aria-label="Primary">
          {navLinks.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              className={({ isActive }) => (isActive ? "active" : undefined)}
              onClick={() => setOpen(false)}
            >
              {link.label}
            </NavLink>
          ))}
        </nav>
      </div>
    </header>
  );
}

export default Navbar;
