// Single place to connect the enquiry form to a backend later (an API route, email service or CRM).
// For now nothing is sent or stored: the entered details never leave the browser.
//
// When connecting it, return { ok: true } on success or { ok: false, reason } on failure,
// and update the success message in ContactForm.jsx.

export async function submitEnquiry(/* values */) {
  return { ok: false, reason: "not-connected" };
}
