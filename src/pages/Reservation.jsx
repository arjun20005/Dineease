import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useBookings } from "../context/BookingContext.jsx";
import {
  AREAS,
  DINNER_SLOTS,
  LUNCH_SLOTS,
  MAX_GUESTS,
  formatTime,
} from "../data/tables.js";
import { todayString } from "../utils/helpers.js";

const INITIAL = {
  name: "",
  phone: "",
  email: "",
  date: "",
  time: "",
  guests: 2,
  area: "Any",
  notes: "",
};

function validate(values) {
  const errors = {};

  if (values.name.trim().length < 2) {
    errors.name = "Please enter your full name.";
  }

  if (!/^[6-9]\d{9}$/.test(values.phone.trim())) {
    errors.phone = "Enter a valid 10-digit mobile number.";
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
    errors.email = "Enter a valid email address.";
  }

  if (!values.date) {
    errors.date = "Please choose a date.";
  } else if (values.date < todayString()) {
    errors.date = "Date cannot be in the past.";
  }

  if (!values.time) {
    errors.time = "Please choose a time slot.";
  } else if (values.date === todayString()) {
    const now = new Date();
    const [h, m] = values.time.split(":").map(Number);
    if (h * 60 + m <= now.getHours() * 60 + now.getMinutes()) {
      errors.time = "That time has already passed today.";
    }
  }

  const guests = Number(values.guests);
  if (!Number.isInteger(guests) || guests < 1 || guests > MAX_GUESTS) {
    errors.guests = `Guests must be between 1 and ${MAX_GUESTS}.`;
  }

  return errors;
}

export default function Reservation() {
  const navigate = useNavigate();
  const { addBooking, findTable } = useBookings();

  const [values, setValues] = useState(INITIAL);
  const [errors, setErrors] = useState({});
  const [submitError, setSubmitError] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setValues((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: undefined }));
    setSubmitError("");
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const found = validate(values);
    setErrors(found);
    if (Object.keys(found).length > 0) return;

    const result = addBooking({
      name: values.name.trim(),
      phone: values.phone.trim(),
      email: values.email.trim(),
      date: values.date,
      time: values.time,
      guests: Number(values.guests),
      area: values.area,
      notes: values.notes.trim(),
    });

    if (!result.ok) {
      setSubmitError(result.error);
      return;
    }
    navigate(`/confirmation/${result.booking.id}`);
  };

  // Live availability hint once date, time and guests are filled in.
  const guestsNum = Number(values.guests);
  const canCheck =
    values.date &&
    values.time &&
    Number.isInteger(guestsNum) &&
    guestsNum >= 1 &&
    guestsNum <= MAX_GUESTS;
  const availableTable = canCheck
    ? findTable(values.date, values.time, guestsNum, values.area)
    : null;

  const fieldClass = (field) =>
    "form-control" + (errors[field] ? " is-invalid" : "");

  return (
    <div className="container py-5">
      <div className="row justify-content-center">
        <div className="col-lg-8">
          <div className="text-center mb-4">
            <h1 className="fw-bold">Reserve a Table</h1>
            <p className="text-muted">
              Fill in your details and we'll confirm your table instantly.
            </p>
          </div>

          <form
            className="card border-0 shadow-sm p-4"
            onSubmit={handleSubmit}
            noValidate
          >
            {submitError && (
              <div className="alert alert-danger" role="alert">
                {submitError}
              </div>
            )}

            <div className="row g-3">
              <div className="col-md-6">
                <label htmlFor="name" className="form-label">
                  Full name
                </label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  className={fieldClass("name")}
                  value={values.name}
                  onChange={handleChange}
                  placeholder="alice"
                />
                <div className="invalid-feedback">{errors.name}</div>
              </div>

              <div className="col-md-6">
                <label htmlFor="phone" className="form-label">
                  Mobile number
                </label>
                <input
                  id="phone"
                  name="phone"
                  type="tel"
                  inputMode="numeric"
                  maxLength={10}
                  className={fieldClass("phone")}
                  value={values.phone}
                  onChange={handleChange}
                  placeholder="9876543210"
                />
                <div className="invalid-feedback">{errors.phone}</div>
              </div>

              <div className="col-12">
                <label htmlFor="email" className="form-label">
                  Email
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  className={fieldClass("email")}
                  value={values.email}
                  onChange={handleChange}
                  placeholder="you@example.com"
                />
                <div className="invalid-feedback">{errors.email}</div>
              </div>

              <div className="col-md-4">
                <label htmlFor="date" className="form-label">
                  Date
                </label>
                <input
                  id="date"
                  name="date"
                  type="date"
                  min={todayString()}
                  className={fieldClass("date")}
                  value={values.date}
                  onChange={handleChange}
                />
                <div className="invalid-feedback">{errors.date}</div>
              </div>

              <div className="col-md-4">
                <label htmlFor="time" className="form-label">
                  Time
                </label>
                <select
                  id="time"
                  name="time"
                  className={
                    "form-select" + (errors.time ? " is-invalid" : "")
                  }
                  value={values.time}
                  onChange={handleChange}
                >
                  <option value="">Select a time</option>
                  <optgroup label="Lunch">
                    {LUNCH_SLOTS.map((s) => (
                      <option key={s} value={s}>
                        {formatTime(s)}
                      </option>
                    ))}
                  </optgroup>
                  <optgroup label="Dinner">
                    {DINNER_SLOTS.map((s) => (
                      <option key={s} value={s}>
                        {formatTime(s)}
                      </option>
                    ))}
                  </optgroup>
                </select>
                <div className="invalid-feedback">{errors.time}</div>
              </div>

              <div className="col-md-4">
                <label htmlFor="guests" className="form-label">
                  Guests
                </label>
                <input
                  id="guests"
                  name="guests"
                  type="number"
                  min={1}
                  max={MAX_GUESTS}
                  className={fieldClass("guests")}
                  value={values.guests}
                  onChange={handleChange}
                />
                <div className="invalid-feedback">{errors.guests}</div>
              </div>

              <div className="col-12">
                <label htmlFor="area" className="form-label">
                  Seating preference
                </label>
                <select
                  id="area"
                  name="area"
                  className="form-select"
                  value={values.area}
                  onChange={handleChange}
                >
                  {AREAS.map((a) => (
                    <option key={a} value={a}>
                      {a === "Any" ? "No preference" : a}
                    </option>
                  ))}
                </select>
              </div>

              <div className="col-12">
                <label htmlFor="notes" className="form-label">
                  Special requests <span className="text-muted">(optional)</span>
                </label>
                <textarea
                  id="notes"
                  name="notes"
                  rows={3}
                  className="form-control"
                  value={values.notes}
                  onChange={handleChange}
                  placeholder="Birthday celebration, high chair, allergies..."
                />
              </div>

              {canCheck && (
                <div className="col-12">
                  {availableTable ? (
                    <div className="alert alert-success mb-0" role="status">
                      A table is available: {availableTable.name} (
                      {availableTable.area}, seats {availableTable.seats}).
                    </div>
                  ) : (
                    <div className="alert alert-warning mb-0" role="status">
                      No table is free for this slot. Try another time or
                      seating area.
                    </div>
                  )}
                </div>
              )}

              <div className="col-12 d-grid">
                <button type="submit" className="btn btn-brand btn-lg">
                  Confirm Reservation
                </button>
              </div>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
