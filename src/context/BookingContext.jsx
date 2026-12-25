import { createContext, useContext, useEffect, useState } from "react";
import { TABLES } from "../data/tables.js";

const BookingContext = createContext(null);
const STORAGE_KEY = "dineease_bookings";

function loadBookings() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export function BookingProvider({ children }) {
  const [bookings, setBookings] = useState(loadBookings);

  // Keep bookings saved in the browser so they survive a page refresh.
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(bookings));
    } catch {
      // Storage can be blocked (private mode); the app still works in memory.
    }
  }, [bookings]);

  // Smallest free table that fits the party, optionally limited to one area.
  const findTable = (date, time, guests, area = "Any") => {
    const taken = new Set(
      bookings
        .filter(
          (b) => b.status === "Confirmed" && b.date === date && b.time === time
        )
        .map((b) => b.tableId)
    );

    return (
      TABLES.filter(
        (t) =>
          t.seats >= guests &&
          !taken.has(t.id) &&
          (area === "Any" || t.area === area)
      ).sort((a, b) => a.seats - b.seats)[0] || null
    );
  };

  const addBooking = (data) => {
    const table = findTable(data.date, data.time, data.guests, data.area);
    if (!table) {
      return {
        ok: false,
        error:
          "Sorry, no table is free for that slot. Please try another time or seating area.",
      };
    }

    const booking = {
      ...data,
      id: "DE" + Date.now().toString(36).toUpperCase().slice(-6),
      tableId: table.id,
      tableName: table.name,
      tableSeats: table.seats,
      tableArea: table.area,
      status: "Confirmed",
      createdAt: new Date().toISOString(),
    };

    setBookings((prev) => [booking, ...prev]);
    return { ok: true, booking };
  };

  const cancelBooking = (id) => {
    setBookings((prev) =>
      prev.map((b) => (b.id === id ? { ...b, status: "Cancelled" } : b))
    );
  };

  const getBooking = (id) => bookings.find((b) => b.id === id);

  return (
    <BookingContext.Provider
      value={{ bookings, addBooking, cancelBooking, getBooking, findTable }}
    >
      {children}
    </BookingContext.Provider>
  );
}

export function useBookings() {
  const ctx = useContext(BookingContext);
  if (!ctx) {
    throw new Error("useBookings must be used inside <BookingProvider>");
  }
  return ctx;
}
