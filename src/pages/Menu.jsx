import { useState } from "react";
import { Link } from "react-router-dom";
import MenuCard from "../components/MenuCard.jsx";
import { CATEGORIES, MENU_ITEMS } from "../data/menu.js";

export default function Menu() {
  const [category, setCategory] = useState("All");
  const [query, setQuery] = useState("");
  const [vegOnly, setVegOnly] = useState(false);

  const q = query.trim().toLowerCase();

  const visible = MENU_ITEMS.filter((item) => {
    const matchCategory = category === "All" || item.category === category;
    const matchVeg = !vegOnly || item.veg;
    const matchQuery =
      q === "" ||
      item.name.toLowerCase().includes(q) ||
      item.description.toLowerCase().includes(q);
    return matchCategory && matchVeg && matchQuery;
  });

  return (
    <div className="container py-5">
      <div className="text-center mb-4">
        <h1 className="fw-bold">Our Menu</h1>
        <p className="text-muted">Freshly prepared, made to order.</p>
      </div>

      {/* Category tabs */}
      <div className="d-flex flex-wrap justify-content-center gap-2 mb-4">
        {CATEGORIES.map((c) => (
          <button
            key={c}
            type="button"
            className={
              "btn rounded-pill " +
              (category === c ? "btn-brand" : "btn-outline-brand")
            }
            onClick={() => setCategory(c)}
          >
            {c}
          </button>
        ))}
      </div>

      {/* Search + veg filter */}
      <div className="row g-3 justify-content-center align-items-center mb-4">
        <div className="col-md-6">
          <input
            type="search"
            className="form-control"
            placeholder="Search dishes..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            aria-label="Search dishes"
          />
        </div>
        <div className="col-auto">
          <div className="form-check form-switch">
            <input
              className="form-check-input"
              type="checkbox"
              role="switch"
              id="vegOnly"
              checked={vegOnly}
              onChange={(e) => setVegOnly(e.target.checked)}
            />
            <label className="form-check-label" htmlFor="vegOnly">
              Veg only
            </label>
          </div>
        </div>
      </div>

      {visible.length === 0 ? (
        <div className="text-center text-muted py-5">
          <p className="fs-5 mb-1">No dishes match your filters.</p>
          <button
            type="button"
            className="btn btn-link"
            onClick={() => {
              setCategory("All");
              setQuery("");
              setVegOnly(false);
            }}
          >
            Clear filters
          </button>
        </div>
      ) : (
        <div className="row g-4">
          {visible.map((item) => (
            <div className="col-sm-6 col-lg-4 col-xl-3" key={item.id}>
              <MenuCard item={item} />
            </div>
          ))}
        </div>
      )}

      <div className="text-center mt-5">
        <Link to="/reserve" className="btn btn-gold btn-lg">
          Reserve a Table
        </Link>
      </div>
    </div>
  );
}
