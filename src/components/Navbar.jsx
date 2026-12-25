import { useState } from "react";
import { Link, NavLink } from "react-router-dom";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  const linkClass = ({ isActive }) => "nav-link" + (isActive ? " active" : "");

  return (
    <nav className="navbar navbar-expand-lg navbar-dark navbar-brand-bg sticky-top shadow-sm">
      <div className="container">
        <Link className="navbar-brand fw-bold fs-4" to="/" onClick={close}>
          🍽️ Dine<span className="text-gold">Ease</span>
        </Link>

        <button
          className="navbar-toggler"
          type="button"
          aria-label="Toggle navigation"
          aria-expanded={open}
          onClick={() => setOpen((o) => !o)}
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className={"collapse navbar-collapse" + (open ? " show" : "")}>
          <ul className="navbar-nav ms-auto align-items-lg-center gap-lg-1">
            <li className="nav-item">
              <NavLink to="/" end className={linkClass} onClick={close}>
                Home
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink to="/menu" className={linkClass} onClick={close}>
                Menu
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink to="/my-bookings" className={linkClass} onClick={close}>
                My Bookings
              </NavLink>
            </li>
            <li className="nav-item ms-lg-2 mt-2 mt-lg-0">
              <Link to="/reserve" className="btn btn-gold" onClick={close}>
                Book a Table
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
}
