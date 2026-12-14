// Input validation shared by the auth Route Handlers and the admin creation script.

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const MAX_PASSWORD_BYTES = 72; // bcrypt ignores anything longer

export const normalizeEmail = (value) => (typeof value === "string" ? value.trim().toLowerCase() : "");

export function validateEmail(email) {
  if (!email) return "Enter your email address.";
  if (email.length > 254 || !EMAIL.test(email)) return "Enter a valid email address.";
  return null;
}

/** Password policy. Admin passwords are longer. */
export function validateNewPassword(password, { admin = false } = {}) {
  const min = admin ? 12 : 8;
  if (typeof password !== "string" || password.length < min) return `Use at least ${min} characters.`;
  if (new TextEncoder().encode(password).length > MAX_PASSWORD_BYTES) return "Use at most 72 characters.";
  if (!/[A-Za-z]/.test(password) || !/\d/.test(password)) return "Include at least one letter and one number.";
  if (admin && (!/[a-z]/.test(password) || !/[A-Z]/.test(password) || !/[^A-Za-z0-9]/.test(password)))
    return "Include upper and lower case letters, a number and a symbol.";
  return null;
}

export function validateName(name) {
  const value = typeof name === "string" ? name.trim().replace(/\s+/g, " ") : "";
  if (value.length < 2) return { error: "Enter your full name." };
  if (value.length > 80) return { error: "Use at most 80 characters." };
  return { value };
}

export function validateLogin(body) {
  const email = normalizeEmail(body?.email);
  const password = typeof body?.password === "string" ? body.password : "";
  const fieldErrors = {};
  const emailError = validateEmail(email);
  if (emailError) fieldErrors.email = emailError;
  if (!password) fieldErrors.password = "Enter your password.";
  else if (password.length > 200) fieldErrors.password = "Password is too long.";
  return { values: { email, password }, fieldErrors };
}

export function validateRegistration(body) {
  const email = normalizeEmail(body?.email);
  const password = typeof body?.password === "string" ? body.password : "";
  const fieldErrors = {};
  const name = validateName(body?.name);
  if (name.error) fieldErrors.name = name.error;
  const emailError = validateEmail(email);
  if (emailError) fieldErrors.email = emailError;
  const passwordError = validateNewPassword(password);
  if (passwordError) fieldErrors.password = passwordError;
  return { values: { name: name.value, email, password }, fieldErrors };
}

/** Optional phone number: digits with an optional leading +, spaces, dashes or brackets. */
export function validatePhone(phone) {
  const value = typeof phone === "string" ? phone.trim().replace(/\s+/g, " ") : "";
  if (!value) return { value: "" };
  if (value.length > 20 || !/^\+?[\d\s()-]{7,20}$/.test(value) || (value.match(/\d/g) ?? []).length < 7) return { error: "Enter a valid phone number." };
  return { value };
}
