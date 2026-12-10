// Sends an enquiry to the website's API (app/api/enquiries), which stores it for the Tripophile team.
// Returns { ok: true } on success or { ok: false, reason, message } on failure.
// kind: "contact" | "build-my-trip" | "partnership"

export async function submitEnquiry(values, kind = "contact") {
  try {
    const response = await fetch("/api/enquiries", {
      method: "POST",
      credentials: "same-origin",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...values, kind }),
    });
    if (response.ok) return { ok: true };
    const data = await response.json().catch(() => ({}));
    return { ok: false, reason: response.status === 429 ? "rate-limited" : "error", message: data.message, fieldErrors: data.fieldErrors };
  } catch {
    return { ok: false, reason: "error" };
  }
}
