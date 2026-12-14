// Departure rules shared by the admin API, the public pages and the enquiry form (client safe).
// Seats and availability are always calculated from the saved capacity, booked seats and the
// cancelled switch, never typed in by hand, so the website cannot show invented availability.

export const AVAILABILITY = ["Available", "Filling Fast", "Sold Out", "Cancelled"];
export const LIMITS = { price: 10_000_000, discount: 90, capacity: 500, days: 60 };
const ISO = /^\d{4}-\d{2}-\d{2}$/;

export const todayInIndia = () => new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Kolkata" }).format(new Date());

/** True for a real calendar date written as YYYY-MM-DD (rejects 2027-02-30). */
export function isIsoDate(value) {
  if (typeof value !== "string" || !ISO.test(value)) return false;
  const d = new Date(`${value}T00:00:00Z`);
  return !Number.isNaN(d.getTime()) && d.toISOString().slice(0, 10) === value;
}

const int = (v) => (v !== "" && v != null && Number.isInteger(Number(v)) ? Number(v) : null);

/** Seats still open: capacity minus booked seats, never below zero. */
export const seatsLeft = (d) => Math.max(0, (int(d.capacity) ?? 0) - (int(d.booked) ?? 0));

/** Few seats left: a quarter of the group or fewer (at least 2 seats). */
export const fillingFastAt = (capacity) => Math.max(2, Math.ceil((int(capacity) ?? 0) / 4));

export function availabilityOf(d) {
  if (d.cancelled) return "Cancelled";
  const left = seatsLeft(d);
  if (left === 0) return "Sold Out";
  return left <= fillingFastAt(d.capacity) ? "Filling Fast" : "Available";
}

/** Price after the discount percentage, rounded to whole rupees. */
export const finalPrice = (d) => Math.round(Number(d.price) * (1 - (Number(d.discount) || 0) / 100));

/** A saved departure as the public pages use it. */
export function departureView(d) {
  const availability = availabilityOf(d);
  return {
    id: String(d.id ?? d._id),
    trek: d.trek,
    startDate: d.startDate,
    endDate: d.endDate || "",
    price: Number(d.price),
    discount: Number(d.discount) || 0,
    finalPrice: finalPrice(d),
    capacity: int(d.capacity),
    seatsLeft: seatsLeft(d),
    availability,
    bookable: availability === "Available" || availability === "Filling Fast",
    note: typeof d.note === "string" ? d.note.trim() : "",
  };
}

/** Departures starting today or later, earliest first. */
export const upcomingDepartures = (list = [], today = todayInIndia()) =>
  list.filter((d) => isIsoDate(d.startDate) && d.startDate >= today).sort((a, b) => a.startDate.localeCompare(b.startDate));

/** The next departure that still takes bookings, or null. */
export const nextOpenDeparture = (list = [], today) => upcomingDepartures(list, today).find((d) => d.bookable) ?? null;

export const formatDepartureDate = (iso, options = { weekday: "short", day: "numeric", month: "short", year: "numeric" }) =>
  isIsoDate(iso) ? new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-IN", { ...options, timeZone: "UTC" }) : "";

/** The next departure of a trek that takes bookings, as a short card line, or null. */
export function nextDepartureSummary(trek, today) {
  const d = nextOpenDeparture(trek.schedule ?? [], today);
  return d ? { id: d.id, date: formatDepartureDate(d.startDate, { day: "numeric", month: "short" }), availability: d.availability, seatsLeft: d.seatsLeft } : null;
}

/** "Kedarkantha Trek, Sat, 9 Jan 2027" for enquiries and the admin. */
export const departureLabel = (trekName, startDate) => [trekName, formatDepartureDate(startDate)].filter(Boolean).join(", ");

/**
 * Server checks for a departure (merged saved and new values). A new departure, or a changed start
 * date, cannot be in the past; existing past departures can still be edited (for example to record
 * the final booked seats). Returns field errors.
 */
export function checkDeparture(values, { existing = null, today = todayInIndia() } = {}) {
  const errors = {};
  const start = values.startDate;
  if (!isIsoDate(start)) errors.startDate = "Choose a valid start date.";
  else if ((!existing || existing.startDate !== start) && start < today) errors.startDate = "The start date cannot be in the past.";
  if (values.endDate) {
    if (!isIsoDate(values.endDate)) errors.endDate = "Choose a valid end date.";
    else if (isIsoDate(start) && values.endDate < start) errors.endDate = "The end date must be on or after the start date.";
    else if (isIsoDate(start) && (Date.parse(values.endDate) - Date.parse(start)) / 864e5 > LIMITS.days) errors.endDate = `A departure can last at most ${LIMITS.days} days.`;
  }
  const price = Number(values.price);
  if (values.price == null || values.price === "" || !Number.isInteger(price) || price < 1 || price > LIMITS.price) errors.price = "Enter the price per person in whole rupees.";
  const discount = values.discount == null || values.discount === "" ? 0 : Number(values.discount);
  if (!Number.isFinite(discount) || discount < 0 || discount > LIMITS.discount) errors.discount = `Use a discount from 0 to ${LIMITS.discount} percent.`;
  const capacity = int(values.capacity);
  if (capacity == null || capacity < 1 || capacity > LIMITS.capacity) errors.capacity = `Enter the group size, from 1 to ${LIMITS.capacity} seats.`;
  const booked = values.booked == null || values.booked === "" ? 0 : int(values.booked);
  if (booked == null || booked < 0) errors.booked = "Enter booked seats as a whole number.";
  else if (capacity != null && booked > capacity) errors.booked = "Booked seats cannot be more than the group size.";
  return errors;
}
