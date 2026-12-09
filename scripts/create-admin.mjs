// Creates (or promotes) a Tripophile administrator account. Run locally, never in the browser:
//
//   npm run create-admin
//
// Reads MONGODB_URI from .env.local. Prompts for name, email and password; the password is typed
// hidden, never echoed or logged, and only its bcrypt hash is stored. No credentials live in code.

import readline from "node:readline";
import mongoose from "mongoose";
import bcrypt from "bcryptjs";
import User from "../models/User.js";
import { normalizeEmail, validateEmail, validateName, validateNewPassword } from "../lib/auth/validation.js";

const rl = readline.createInterface({ input: process.stdin, output: process.stdout, terminal: true });
const ask = (question) => new Promise((resolve) => rl.question(question, (answer) => resolve(answer.trim())));

// Hidden input: the prompt is printed, then all terminal echo is muted until Enter is pressed.
let muted = false;
const write = rl._writeToOutput.bind(rl);
rl._writeToOutput = (text) => {
  if (!muted) write(text);
};
function askHidden(question) {
  process.stdout.write(question);
  muted = true;
  return new Promise((resolve) =>
    rl.question("", (answer) => {
      muted = false;
      process.stdout.write("\n");
      resolve(answer);
    }),
  );
}

async function main() {
  if (!process.stdin.isTTY) throw new Error("Run this script in an interactive terminal.");
  if (!process.env.MONGODB_URI) throw new Error("MONGODB_URI is not set. Run with: npm run create-admin");

  console.log("\nCreate a Tripophile administrator\n");
  let name;
  for (;;) {
    const result = validateName(await ask("Full name: "));
    if (!result.error) {
      name = result.value;
      break;
    }
    console.log(`  ${result.error}`);
  }
  let email;
  for (;;) {
    email = normalizeEmail(await ask("Email: "));
    const error = validateEmail(email);
    if (!error) break;
    console.log(`  ${error}`);
  }
  let password;
  for (;;) {
    password = await askHidden("Password (12+ chars, upper, lower, number, symbol): ");
    const error = validateNewPassword(password, { admin: true });
    if (error) {
      console.log(`  ${error}`);
      continue;
    }
    if ((await askHidden("Confirm password: ")) === password) break;
    console.log("  Passwords do not match.");
  }

  await mongoose.connect(process.env.MONGODB_URI, { dbName: "tripophile", serverSelectionTimeoutMS: 10000 });
  const existing = await User.findOne({ email });
  if (existing) {
    const answer = (await ask(`An account for ${email} exists (role: ${existing.role}). Make it an admin and reset its password? (yes/no): `)).toLowerCase();
    if (answer !== "yes") {
      console.log("No changes made.");
      return;
    }
  }

  const passwordHash = await bcrypt.hash(password, 12);
  password = null;
  await User.updateOne(
    { email },
    { $set: { name, passwordHash, role: "admin", status: "active" }, $setOnInsert: { email } },
    { upsert: true, runValidators: true },
  );
  // Any sessions from before (for example as a customer) are revoked.
  const user = await User.findOne({ email }).lean();
  await mongoose.connection.collection("sessions").deleteMany({ user: user._id });
  console.log(`\nAdministrator ready: ${email}. Sign in at /admin/login\n`);
}

main()
  .catch((error) => {
    // Database errors are reported by type only, so connection details never reach the terminal log.
    console.error(`\nCould not create the administrator: ${error.name?.startsWith("Mongo") ? error.name : error.message}`);
    process.exitCode = 1;
  })
  .finally(async () => {
    rl.close();
    await mongoose.disconnect().catch(() => {});
  });
