import { NavLink, Link } from "react-router-dom";
import { useState } from "react";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  const toggle = () => setOpen((o) => !o);
  const close = () => setOpen(false);

  return (
    <header className="navbar">
      <div className="container nav-inner">
        <Link to="/" className="logo" onClick={close}>
          AMRUTAM
        </Link>

        <button className="nav-toggle" onClick={toggle}>
          ☰
        </button>

        <nav className={`nav-links ${open ? "nav-open" : ""}`}>
          <NavLink to="/find-doctors" onClick={close}>
            Find Doctors
          </NavLink>
          <NavLink to="/lab-tests" onClick={close}>
            Lab Tests
          </NavLink>
          <NavLink to="/store" onClick={close}>
            Shop
          </NavLink>
          <NavLink to="/forum" onClick={close}>
            Forum
          </NavLink>
          <NavLink to="/about" onClick={close}>
            About
          </NavLink>
          <NavLink to="/contact" onClick={close}>
            Contact
          </NavLink>
        </nav>

        <div className="nav-actions">
          <Link to="/login" className="btn btn-outline" onClick={close}>
            Login
          </Link>
          <Link to="/profile" className="avatar" onClick={close}>
            😊
          </Link>
        </div>
      </div>
    </header>
  );
}
