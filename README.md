# DineEase: Hotel Dining & Table Reservation

A responsive restaurant dining and table booking website built with
**React.js**, **JavaScript** and **Bootstrap 5**.

## Features

- Home page with hero section, features and guest favourites
- Menu with 5 categories, search, and a veg-only filter
- Table reservation form with validation (name, 10-digit mobile, email, date, time, guests)
- Automatic table assignment: picks the smallest free table that fits the party,
  optionally limited to Indoor / Outdoor / Private Dining
- Double booking prevention (same table, date and time cannot be booked twice)
- Booking confirmation page with booking ID, print option and cancel option
- "My Bookings" page, saved in the browser with `localStorage`
- Fully responsive layout (mobile, tablet, desktop)

## Tech stack

React 18, React Router v6, Bootstrap 5, Vite

## Run locally

Requires Node.js 18 or newer.

```bash
npm install
npm run dev
```

Open the URL shown in the terminal (usually http://localhost:5173).

Build for production:

```bash
npm run build
npm run preview
```

## Project structure

```
dineease/
├── index.html
├── package.json
├── vite.config.js
└── src/
    ├── main.jsx                 # entry: Router + BookingProvider
    ├── App.jsx                  # routes
    ├── index.css                # theme and custom styles
    ├── context/
    │   └── BookingContext.jsx   # booking state, table assignment, localStorage
    ├── data/
    │   ├── menu.js              # menu items and categories
    │   └── tables.js            # tables, seating areas, time slots
    ├── utils/
    │   └── helpers.js           # date and price helpers
    ├── components/
    │   ├── Navbar.jsx
    │   ├── Footer.jsx
    │   └── MenuCard.jsx
    └── pages/
        ├── Home.jsx
        ├── Menu.jsx
        ├── Reservation.jsx
        ├── Confirmation.jsx
        └── MyBookings.jsx
```

## Ideas to extend

- Connect to a Node.js / Express + MongoDB or MySQL backend instead of `localStorage`
- Add an admin page to view and manage all bookings
- Add online food ordering with a cart
- Send confirmation emails (EmailJS or a backend mailer)
