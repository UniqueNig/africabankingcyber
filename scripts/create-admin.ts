// Creates a dashboard login, or resets the password of an existing one.
// Usage: npm run create-admin -- you@example.com "Full Name"
// The password is asked for interactively so it never lands in shell history.
import { config } from "dotenv";
config({ path: [".env.local", ".env"], quiet: true });
import bcrypt from "bcryptjs";
import mongoose from "mongoose";
import { createInterface } from "node:readline/promises";
import { AdminUserModel } from "../src/models";

/** Reads a password from the keyboard, showing * for each character. */
async function askHidden(question: string): Promise<string> {
  const stdin = process.stdin;
  process.stdout.write(question);

  // Piped input (no terminal): read one line as-is.
  if (!stdin.isTTY) {
    const rl = createInterface({ input: stdin });
    const line = await rl[Symbol.asyncIterator]().next();
    rl.close();
    return String(line.value ?? "");
  }

  return new Promise((resolve, reject) => {
    let value = "";
    stdin.setRawMode(true);
    stdin.resume();
    stdin.setEncoding("utf8");

    const done = (err?: Error) => {
      stdin.setRawMode(false);
      stdin.pause();
      stdin.off("data", onData);
      process.stdout.write("\n");
      if (err) reject(err);
      else resolve(value);
    };

    const onData = (chunk: string) => {
      for (const ch of chunk) {
        if (ch === "\r" || ch === "\n") return done();
        if (ch === "\u0003") return done(new Error("Cancelled.")); // Ctrl+C
        if (ch === "\u0008" || ch === "\u007f") {
          // Backspace
          if (value.length) {
            value = value.slice(0, -1);
            process.stdout.write("\b \b");
          }
        } else if (ch >= " ") {
          value += ch;
          process.stdout.write("*");
        }
      }
    };
    stdin.on("data", onData);
  });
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
