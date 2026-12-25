import { Link, useParams } from "react-router-dom";
import { useBookings } from "../context/BookingContext.jsx";
import { formatTime } from "../data/tables.js";
import { formatDate } from "../utils/helpers.js";

function Row({ label, value }) {
  return (
    <div className="d-flex justify-content-between border-bottom py-2">
      <span className="text-muted">{label}</span>
      <span className="fw-semibold text-end">{value}</span>
    </div>
  );
}

export default function Confirmation() {
  const { id } = useParams();
  const { getBooking, cancelBooking } = useBookings();
  const booking = getBooking(id);

  if (!booking) {
    return (
      <div className="container py-5 text-center">
        <h1 className="fw-bold">Booking not found</h1>
        <p className="text-muted">
          We couldn't find a booking with ID <code>{id}</code> on this device.
        </p>
        <Link to="/reserve" className="btn btn-brand">
          Make a New Reservation
        </Link>
      </div>
    );
  }

  const cancelled = booking.status === "Cancelled";

  const handleCancel = () => {
    if (window.confirm("Cancel this reservation?")) {
      cancelBooking(booking.id);
    }
  };

  return (
    <div className="container py-5">
      <div className="row justify-content-center">
        <div className="col-lg-6">
          <div className="text-center mb-4">
            <div className="display-3" aria-hidden="true">
              {cancelled ? "❌" : "🎉"}
            </div>
            <h1 className="fw-bold">
              {cancelled ? "Reservation Cancelled" : "Booking Confirmed!"}
            </h1>
            <p className="text-muted">
              {cancelled
                ? "This reservation has been cancelled."
                : `Thank you, ${booking.name}. Your table is reserved.`}
            </p>
          </div>

          <div className="card border-0 shadow-sm p-4" id="ticket">
            <div className="text-center mb-3">
              <span className="text-muted small">Booking ID</span>
              <div className="fs-3 fw-bold text-brand letter-space">
                {booking.id}
              </div>
              <span
                className={
                  "badge " + (cancelled ? "bg-danger" : "bg-success")
                }
              >
                {booking.status}
              </span>
            </div>

            <Row label="Date" value={formatDate(booking.date)} />
            <Row label="Time" value={formatTime(booking.time)} />
            <Row label="Guests" value={booking.guests} />
            <Row
              label="Table"
              value={`${booking.tableName} (${booking.tableArea})`}
            />
            <Row label="Name" value={booking.name} />
            <Row label="Mobile" value={booking.phone} />
            <Row label="Email" value={booking.email} />
            {booking.notes && <Row label="Requests" value={booking.notes} />}
          </div>

          <div className="d-flex flex-wrap justify-content-center gap-2 mt-4 no-print">
            <button
              type="button"
              className="btn btn-outline-brand"
              onClick={() => window.print()}
            >
              Print
            </button>
            {!cancelled && (
              <button
                type="button"
                className="btn btn-outline-danger"
                onClick={handleCancel}
              >
                Cancel Booking
              </button>
            )}
            <Link to="/my-bookings" className="btn btn-brand">
              My Bookings
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
