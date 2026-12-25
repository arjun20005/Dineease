import { Link } from "react-router-dom";
import { useBookings } from "../context/BookingContext.jsx";
import { formatTime } from "../data/tables.js";
import { formatDate } from "../utils/helpers.js";

export default function MyBookings() {
  const { bookings, cancelBooking } = useBookings();

  const handleCancel = (id) => {
    if (window.confirm("Cancel this reservation?")) {
      cancelBooking(id);
    }
  };

  return (
    <div className="container py-5">
      <div className="text-center mb-4">
        <h1 className="fw-bold">My Bookings</h1>
        <p className="text-muted">Reservations made from this device.</p>
      </div>

      {bookings.length === 0 ? (
        <div className="text-center py-5">
          <p className="fs-5 text-muted">You have no bookings yet.</p>
          <Link to="/reserve" className="btn btn-brand">
            Book a Table
          </Link>
        </div>
      ) : (
        <div className="row g-4">
          {bookings.map((b) => {
            const cancelled = b.status === "Cancelled";
            return (
              <div className="col-md-6 col-lg-4" key={b.id}>
                <div className="card h-100 border-0 shadow-sm">
                  <div className="card-body">
                    <div className="d-flex justify-content-between align-items-start mb-2">
                      <h5 className="card-title mb-0">{b.id}</h5>
                      <span
                        className={
                          "badge " + (cancelled ? "bg-danger" : "bg-success")
                        }
                      >
                        {b.status}
                      </span>
                    </div>
                    <p className="mb-1">
                      📅 {formatDate(b.date)} at {formatTime(b.time)}
                    </p>
                    <p className="mb-1">👥 {b.guests} guests</p>
                    <p className="mb-1">
                      🪑 {b.tableName} ({b.tableArea})
                    </p>
                    <p className="text-muted small mb-0">Booked by {b.name}</p>
                  </div>
                  <div className="card-footer bg-white border-0 d-flex gap-2">
                    <Link
                      to={`/confirmation/${b.id}`}
                      className="btn btn-sm btn-outline-brand"
                    >
                      View
                    </Link>
                    {!cancelled && (
                      <button
                        type="button"
                        className="btn btn-sm btn-outline-danger"
                        onClick={() => handleCancel(b.id)}
                      >
                        Cancel
                      </button>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
