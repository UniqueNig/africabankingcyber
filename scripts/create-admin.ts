// Creates a dashboard login, or resets the password of an existing one.
// Usage: npm run create-admin -- you@example.com "Full Name"
// The password is asked for interactively so it never lands in shell history.
import { config } from "dotenv";
config({ path: [".env.local", ".env"], quiet: true });
import bcrypt from "bcryptjs";
import mongoose from "mongoose";
import { createInterface } from "node:readline/promises";
import { AdminUserModel } from "../src/models";

async function askHidden(question: string) {
  const rl = createInterface({ input: process.stdin, output: process.stdout, terminal: true });
  // Mute echo while typing the password.
  const out = rl as unknown as { _writeToOutput: (s: string) => void };
  const write = out._writeToOutput.bind(rl);
  out._writeToOutput = (s: string) => write(s.startsWith(question) ? s : "*");
  const answer = await rl.question(question);
  rl.close();
  process.stdout.write("\n");
  return answer;
}

async function main() {
  const [email, ...nameParts] = process.argv.slice(2);
  const name = nameParts.join(" ").trim() || "Admin";
  if (!email || !/^\S+@\S+\.\S+$/.test(email)) {
    throw new Error('Usage: npm run create-admin -- you@example.com "Full Name"');
  }
  const uri = process.env.MONGODB_URI;
  if (!uri) throw new Error("Set MONGODB_URI in .env.local first.");

  const password = process.env.ADMIN_PASSWORD ?? (await askHidden("Password (min 10 characters): "));
  if (password.length < 10) throw new Error("Password must be at least 10 characters.");

  await mongoose.connect(uri);
  const passwordHash = await bcrypt.hash(password, 12);
  const existing = await AdminUserModel.exists({ email: email.toLowerCase() });
  await AdminUserModel.updateOne(
    { email: email.toLowerCase() },
    { $set: { email: email.toLowerCase(), name, passwordHash } },
    { upsert: true },
  );
  console.log(existing ? `Updated ${email}.` : `Created admin ${email}.`);
  await mongoose.disconnect();
}

main().catch((err) => {
  console.error(err.message ?? err);
  process.exit(1);
});
