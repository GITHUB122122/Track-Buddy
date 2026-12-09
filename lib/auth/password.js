import "server-only";
import bcrypt from "bcryptjs";

const COST = 12;
let dummyHash;

export const hashPassword = (password) => bcrypt.hash(password, COST);

/**
 * Compares a password with a stored hash. When the account does not exist, a dummy hash is still
 * compared so the response time does not reveal which emails are registered.
 */
export async function verifyPassword(password, hash) {
  if (!hash) {
    dummyHash ??= await bcrypt.hash("tripophile-timing-equaliser", COST);
    await bcrypt.compare(password, dummyHash);
    return false;
  }
  return bcrypt.compare(password, hash);
}
