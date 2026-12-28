// Hands Build My Trip answers to the Contact page form without a backend or URL parameters.
// The planner stores a ready-made message in sessionStorage and fires an event; ContactForm reads it
// on mount (after navigating to /contact) or on the event (when already on /contact), then clears it.

const STORAGE_KEY = "tripophile:trip-enquiry";
export const TRIP_ENQUIRY_EVENT = "tripophile:trip-enquiry";

export function buildTripMessage(steps, answers) {
  const lines = steps.map((step) => `${step.summaryLabel}: ${answers[step.id] ?? "Not specified"}`);
  return `Hello, I would like help planning a trip with these preferences:\n\n${lines.join("\n")}\n\n`;
}

export function saveTripEnquiry(message) {
  try {
    sessionStorage.setItem(STORAGE_KEY, message);
  } catch {
    // Storage can be unavailable (private mode); the form then simply stays empty.
  }
  window.dispatchEvent(new Event(TRIP_ENQUIRY_EVENT));
}

export function takeTripEnquiry() {
  try {
    const message = sessionStorage.getItem(STORAGE_KEY);
    if (message) sessionStorage.removeItem(STORAGE_KEY);
    return message;
  } catch {
    return null;
  }
}

// "Enquire" on a trek page departure card selects that departure in the form on the same page
// (ContactForm listens for this event) instead of opening the Contact page.
export const DEPARTURE_SELECT_EVENT = "tripophile:select-departure";

export function selectDeparture(departure) {
  window.dispatchEvent(new CustomEvent(DEPARTURE_SELECT_EVENT, { detail: departure }));
}
