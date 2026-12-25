import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="navbar-brand-bg text-light mt-5 py-4">
      <div className="container">
        <div className="row gy-3">
          <div className="col-md-4">
            <h5 className="fw-bold">
              Dine<span className="text-gold">Ease</span>
            </h5>
            <p className="small mb-0 text-light-emphasis">
              Fine dining made simple. Browse the menu and reserve your table in
              under a minute.
            </p>
          </div>
          <div className="col-6 col-md-4">
            <h6 className="text-gold">Quick Links</h6>
            <ul className="list-unstyled small mb-0">
              <li>
                <Link to="/menu" className="footer-link">
                  Menu
                </Link>
              </li>
              <li>
                <Link to="/reserve" className="footer-link">
                  Reserve a Table
                </Link>
              </li>
              <li>
                <Link to="/my-bookings" className="footer-link">
                  My Bookings
                </Link>
              </li>
            </ul>
          </div>
          <div className="col-6 col-md-4">
            <h6 className="text-gold">Opening Hours</h6>
            <p className="small mb-0">
              Lunch: 12:00 PM – 3:00 PM
              <br />
              Dinner: 7:00 PM – 10:30 PM
              <br />
              Open all 7 days
            </p>
          </div>
        </div>
        <hr className="border-secondary" />
        <p className="text-center small mb-0">
          © {new Date().getFullYear()} DineEase. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
