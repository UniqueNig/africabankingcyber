import Image from "next/image";
import { connection } from "next/server";
import { isDbConfigured } from "@/lib/db";
import { LoginForm } from "./LoginForm";

export const metadata = { title: "Sign in" };

export default async function LoginPage() {
  // Check env vars per request, not once at build time.
  await connection();
  const missing = [
    !isDbConfigured() && "MONGODB_URI",
    !(process.env.SESSION_SECRET && process.env.SESSION_SECRET.length >= 32) && "SESSION_SECRET",
  ].filter(Boolean) as string[];

  return (
    <main className="relative grid min-h-dvh place-items-center overflow-hidden px-5 py-12">
      <div className="bg-cyber-grid absolute inset-0 opacity-60" aria-hidden />
      <div className="absolute -top-40 left-1/2 size-[600px] -translate-x-1/2 rounded-full bg-royal/25 blur-[140px]" aria-hidden />

      <div className="relative w-full max-w-sm">
        <div className="mb-8 flex flex-col items-center gap-4 text-center">
          <span className="rounded-xl bg-white px-3 py-2">
            <Image src="/brand/logo-main.webp" alt="Africa Banking Cyber-AI & Resilience Summit" width={764} height={400} className="h-14 w-auto" preload />
          </span>
          <div>
            <h1 className="font-display text-2xl font-extrabold text-white">Content dashboard</h1>
            <p className="mt-1 text-sm text-text-3">Sign in to update the website.</p>
          </div>
        </div>

        <div className="rounded-2xl panel p-6 shadow-2xl">
          {missing.length > 0 ? (
            <div className="space-y-2 text-sm text-text-2">
              <p className="font-semibold text-white">The dashboard isn&apos;t set up yet.</p>
              <p>
                Add these environment variables, then restart: <code className="text-cyber-2">{missing.join(", ")}</code>.
                See the README for details.
              </p>
            </div>
          ) : (
            <LoginForm />
          )}
        </div>
      </div>
    </main>
  );
}
