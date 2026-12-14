// Customer authentication client: the single place the website talks to the auth backend
// (app/api/auth/customer/*). The server hashes passwords, always assigns the "user" role itself,
// and keeps the session in an httpOnly cookie, so nothing is ever stored in localStorage.
//
// Responses: success { user: { id, name, email, role } }; failure
// { message, code?, fieldErrors?: { email?, password?, name? } } with a 4xx/5xx status.
// Admin sign in is separate and lives only in the /admin portal; customer accounts never grant
// admin access. Set NEXT_PUBLIC_CUSTOMER_AUTH_ENABLED=false to switch customer sign in off.

export const CUSTOMER_AUTH_ENABLED = process.env.NEXT_PUBLIC_CUSTOMER_AUTH_ENABLED !== "false";

const ENDPOINTS = {
  session: "/api/auth/customer/session",
  signIn: "/api/auth/customer/login",
  register: "/api/auth/customer/register",
  forgotPassword: "/api/auth/customer/forgot-password",
  resetPassword: "/api/auth/customer/reset-password",
  checkReset: "/api/auth/customer/reset-password/check",
  verifyEmail: "/api/auth/customer/verify-email",
  resendVerification: "/api/auth/customer/verify-email/resend",
  signOut: "/api/auth/customer/logout",
  account: "/api/account",
  profile: "/api/account/profile",
  password: "/api/account/password",
  reviews: "/api/account/reviews",
};

export const UNAVAILABLE_MESSAGE = "Customer accounts are not available yet. They will open once our booking system goes live.";

export class AuthError extends Error {
  constructor(message, { code = "error", fieldErrors = {} } = {}) {
    super(message);
    this.name = "AuthError";
    this.code = code;
    this.fieldErrors = fieldErrors;
  }
}

async function request(path, body, method = body ? "POST" : "GET") {
  if (!CUSTOMER_AUTH_ENABLED) throw new AuthError(UNAVAILABLE_MESSAGE, { code: "unavailable" });

  let response;
  try {
    response = await fetch(path, {
      method,
      credentials: "same-origin", // the session travels in an httpOnly cookie, never in JS
      headers: body ? { "Content-Type": "application/json" } : undefined,
      body: body ? JSON.stringify(body) : undefined,
    });
  } catch {
    throw new AuthError("We could not reach the server. Please check your connection and try again.", { code: "network" });
  }

  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw new AuthError(data.message ?? "Something went wrong. Please try again.", { code: data.code, fieldErrors: data.fieldErrors });
  }
  return data;
}

/** The signed in customer, or null. */
export async function getCustomerSession() {
  if (!CUSTOMER_AUTH_ENABLED) return null;
  try {
    return (await request(ENDPOINTS.session)).user ?? null;
  } catch {
    return null;
  }
}

export const signInCustomer = async ({ email, password }) => (await request(ENDPOINTS.signIn, { email, password })).user;

// No role is sent: the server assigns "customer" to every public registration.
export const registerCustomer = async ({ name, email, password }) => (await request(ENDPOINTS.register, { name, email, password })).user;

export const requestPasswordReset = async ({ email }) => request(ENDPOINTS.forgotPassword, { email });

/* Password reset and email confirmation. Tokens come from the emailed link and are only ever sent
   back to the server in a POST body, never in a URL. */
export const checkResetLink = async (token) => (await request(ENDPOINTS.checkReset, { token })).valid === true;
export const resetPassword = async ({ token, password }) => request(ENDPOINTS.resetPassword, { token, password });
export const confirmEmail = async (token) => request(ENDPOINTS.verifyEmail, { token });
export const resendVerificationEmail = async () => request(ENDPOINTS.resendVerification, {});
export const signOutCustomer = async () => request(ENDPOINTS.signOut, {});

/* Account page: the signed in customer's own data only. */
export const getAccount = async () => request(ENDPOINTS.account);
export const updateProfile = async ({ name, phone }) => (await request(ENDPOINTS.profile, { name, phone }, "PATCH")).profile;
export const changePassword = async ({ currentPassword, newPassword }) => request(ENDPOINTS.password, { currentPassword, newPassword });
export const submitReview = async ({ trip, rating, text }) => (await request(ENDPOINTS.reviews, { trip, rating, text })).review;
