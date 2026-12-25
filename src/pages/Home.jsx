import { Link } from "react-router-dom";
import MenuCard from "../components/MenuCard.jsx";
import { MENU_ITEMS } from "../data/menu.js";

const FEATURES = [
  {
    icon: "📖",
    title: "Browse the Menu",
    text: "Explore starters, mains, biryanis, desserts and drinks with veg and non-veg labels.",
  },
  {
    icon: "📅",
    title: "Reserve Instantly",
    text: "Pick a date, time and seating area. We assign the best free table automatically.",
  },
  {
    icon: "✅",
    title: "Instant Confirmation",
    text: "Get a booking ID and a printable confirmation as soon as you book.",
  },
];

export default function Home() {
  const popular = MENU_ITEMS.filter((i) => i.popular).slice(0, 4);

  return (
    <>
      <section className="hero text-white d-flex align-items-center">
        <div className="container py-5">
          <div className="row">
            <div className="col-lg-7">
              <p className="text-gold text-uppercase fw-semibold mb-2">
                Hotel Dining & Table Reservation
              </p>
              <h1 className="display-4 fw-bold mb-3">
                Good food deserves a table that's{" "}
                <span className="text-gold">ready for you</span>.
              </h1>
              <p className="lead mb-4">
                Reserve your table in under a minute and skip the wait. Lunch and
                dinner seatings, indoor, garden and private dining.
              </p>
              <div className="d-flex flex-wrap gap-2">
                <Link to="/reserve" className="btn btn-gold btn-lg">
                  Book a Table
                </Link>
                <Link to="/menu" className="btn btn-outline-light btn-lg">
                  View Menu
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="container py-5">
        <div className="row g-4">
          {FEATURES.map((f) => (
            <div className="col-md-4" key={f.title}>
              <div className="card h-100 border-0 shadow-sm text-center p-3">
                <div className="display-5 mb-2" aria-hidden="true">
                  {f.icon}
                </div>
                <h5 className="fw-bold">{f.title}</h5>
                <p className="text-muted mb-0">{f.text}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="container pb-5">
        <div className="d-flex justify-content-between align-items-end mb-3">
          <div>
            <h2 className="fw-bold mb-0">Guest Favourites</h2>
            <p className="text-muted mb-0">Most ordered dishes this month</p>
          </div>
          <Link to="/menu" className="btn btn-outline-brand">
            Full Menu →
          </Link>
        </div>
        <div className="row g-4">
          {popular.map((item) => (
            <div className="col-sm-6 col-lg-3" key={item.id}>
              <MenuCard item={item} />
            </div>
          ))}
        </div>
      </section>

      <section className="cta-band text-center text-white py-5">
        <div className="container">
          <h2 className="fw-bold">Planning a family dinner or celebration?</h2>
          <p className="mb-4">
            Our private rooms seat up to 10 guests. Reserve yours today.
          </p>
          <Link to="/reserve" className="btn btn-gold btn-lg">
            Reserve Now
          </Link>
        </div>
      </section>
    </>
  );
}
