"use client";

import { Loader2 } from "lucide-react";
import { useState, useTransition } from "react";
import { SETTINGS_FIELDS } from "@/lib/admin/collections";
import type { SiteSettings } from "@/lib/types";
import { saveSettings } from "@/app/admin/actions";
import { FieldInput } from "./FieldInput";
import { useToast } from "./Toast";

export function SettingsForm({ initial }: { initial: SiteSettings }) {
  const toast = useToast();
  const [values, setValues] = useState<Record<string, unknown>>(initial as unknown as Record<string, unknown>);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [saving, startSaving] = useTransition();

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    startSaving(async () => {
      const res = await saveSettings(values);
      setErrors(res.fieldErrors ?? {});
      if (res.message) toast(res.ok, res.message);
    });
  };

  return (
    <form onSubmit={submit} noValidate className="space-y-8">
      {SETTINGS_FIELDS.map((section) => (
        <fieldset key={section.section} className="rounded-2xl border border-white/10 bg-ink-2/50 p-6">
          <legend className="px-2 font-display text-base font-bold text-white">{section.section}</legend>
          <div className="space-y-5">
            {section.fields.map((f) => (
              <FieldInput key={f.name} field={f} value={values[f.name]} error={errors[f.name]} onChange={(v) => setValues((s) => ({ ...s, [f.name]: v }))} />
            ))}
          </div>
        </fieldset>
      ))}
      <div className="sticky bottom-0 -mx-1 flex justify-end border-t border-white/10 bg-ink-1/90 px-1 py-4 backdrop-blur">
        <button
          type="submit"
          disabled={saving}
          className="inline-flex items-center gap-2 rounded-lg bg-cyber px-6 py-3 text-sm font-semibold text-white transition hover:bg-cyber/85 disabled:opacity-60"
        >
          {saving && <Loader2 className="size-4 animate-spin" />}
          Save settings
        </button>
      </div>
    </form>
  );
}
