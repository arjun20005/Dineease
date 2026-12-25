// Every physical table in the restaurant.
// `area` is what the guest picks in the reservation form.
export const AREAS = ["Any", "Indoor", "Outdoor", "Private Dining"];

export const TABLES = [
  { id: "T1", name: "Table 1", seats: 2, area: "Indoor" },
  { id: "T2", name: "Table 2", seats: 2, area: "Indoor" },
  { id: "T3", name: "Table 3", seats: 4, area: "Indoor" },
  { id: "T4", name: "Table 4", seats: 4, area: "Indoor" },
  { id: "T5", name: "Table 5", seats: 4, area: "Indoor" },
  { id: "O1", name: "Garden Table 1", seats: 4, area: "Outdoor" },
  { id: "O2", name: "Garden Table 2", seats: 4, area: "Outdoor" },
  { id: "O3", name: "Garden Table 3", seats: 6, area: "Outdoor" },
  { id: "P1", name: "Private Room A", seats: 8, area: "Private Dining" },
  { id: "P2", name: "Private Room B", seats: 10, area: "Private Dining" },
];

export const MAX_GUESTS = 10;

// Lunch 12:00 - 15:00 and dinner 19:00 - 22:30, every 30 minutes.
function buildSlots(startHour, startMin, endHour, endMin) {
  const slots = [];
  let h = startHour;
  let m = startMin;
  while (h < endHour || (h === endHour && m <= endMin)) {
    slots.push(`${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}`);
    m += 30;
    if (m === 60) {
      m = 0;
      h += 1;
    }
  }
  return slots;
}

export const LUNCH_SLOTS = buildSlots(12, 0, 15, 0);
export const DINNER_SLOTS = buildSlots(19, 0, 22, 30);
export const ALL_SLOTS = [...LUNCH_SLOTS, ...DINNER_SLOTS];

export function formatTime(slot) {
  const [h, m] = slot.split(":").map(Number);
  const suffix = h >= 12 ? "PM" : "AM";
  const hour12 = h % 12 === 0 ? 12 : h % 12;
  return `${hour12}:${String(m).padStart(2, "0")} ${suffix}`;
}
