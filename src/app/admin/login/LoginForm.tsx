"use client";

import { Loader2, LogIn } from "lucide-react";
import { useActionState } from "react";
import { inputClass } from "@/components/admin/FieldInput";
import { login } from "../actions";

export function LoginForm() {
  const [state, action, pending] = useActionState(login, undefined);
  return (
    <form action={action} className="space-y-4" noValidate>
      <div>
        <label htmlFor="email" className="mb-1.5 block text-sm font-semibold text-white">
          Email
        </label>
        <input id="email" name="email" type="email" autoComplete="username" required key={state?.email} defaultValue={state?.email} className={inputClass} aria-invalid={Boolean(state?.fieldErrors?.email)} />
        {state?.fieldErrors?.email && <p className="mt-1.5 text-xs text-red-400">{state.fieldErrors.email}</p>}
      </div>
      <div>
        <label htmlFor="password" className="mb-1.5 block text-sm font-semibold text-white">
          Password
        </label>
        <input id="password" name="password" type="password" autoComplete="current-password" required className={inputClass} aria-invalid={Boolean(state?.fieldErrors?.password)} />
        {state?.fieldErrors?.password && <p className="mt-1.5 text-xs text-red-400">{state.fieldErrors.password}</p>}
      </div>
      {state?.message && (
        <p role="alert" className="rounded-lg border border-red-400/30 bg-red-950/50 px-3 py-2 text-sm text-red-200">
          {state.message}
        </p>
      )}
      <button
        type="submit"
        disabled={pending}
        className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-linear-to-r from-cyber to-royal px-4 py-3 font-display font-bold text-white transition hover:opacity-90 disabled:opacity-60"
      >
        {pending ? <Loader2 className="size-4 animate-spin" /> : <LogIn className="size-4" />}
        Sign in
      </button>
    </form>
  );
}
