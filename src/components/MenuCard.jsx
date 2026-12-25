import { formatPrice } from "../utils/helpers.js";

export default function MenuCard({ item }) {
  return (
    <div className="card h-100 menu-card border-0 shadow-sm">
      <div className="menu-emoji d-flex align-items-center justify-content-center">
        <span aria-hidden="true">{item.emoji}</span>
      </div>
      <div className="card-body d-flex flex-column">
        <div className="d-flex justify-content-between align-items-start mb-1">
          <h5 className="card-title mb-0">{item.name}</h5>
          <span
            className={"veg-dot " + (item.veg ? "veg" : "nonveg")}
            title={item.veg ? "Vegetarian" : "Non-vegetarian"}
            aria-label={item.veg ? "Vegetarian" : "Non-vegetarian"}
          ></span>
        </div>
        <p className="card-text text-muted small flex-grow-1">
          {item.description}
        </p>
        <div className="d-flex justify-content-between align-items-center">
          <span className="fw-bold fs-5 text-brand">
            {formatPrice(item.price)}
          </span>
          <div className="d-flex gap-1">
            {item.popular && (
              <span className="badge bg-warning text-dark">Popular</span>
            )}
            <span className="badge bg-light text-dark border">
              {item.category}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
