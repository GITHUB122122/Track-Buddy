// Display helpers shared by admin components. Dates are formatted in UTC so server and client match.
const dateFormat = new Intl.DateTimeFormat("en-IN", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" });

export const formatDate = (value) => (value ? dateFormat.format(new Date(`${value}T00:00:00Z`)) : "");
export const formatCurrency = (value) => (value || value === 0 ? `₹${Number(value).toLocaleString("en-IN")}` : "");
export const today = () => new Date().toISOString().slice(0, 10);
