"use client";

import { Info, Loader2 } from "lucide-react";
import { useState, useTransition } from "react";
import { REGION_FIELDS, SETTINGS_FIELDS, type FieldSection } from "@/lib/admin/collections";
import type { ActionResult } from "@/lib/admin/validation";
import type { RegionalSite, SiteSettings } from "@/lib/types";
import { saveRegionalSite, saveSettings } from "@/app/admin/actions";
import { FieldInput } from "./FieldInput";
import { useToast } from "./Toast";

/** A long form split into titled boxes, saved in one go. */
function SectionsForm({
  sections,
  initial,
  save,
  submitLabel,
}: {
  sections: FieldSection[];
  initial: Record<string, unknown>;
  save: (values: Record<string, unknown>) => Promise<ActionResult>;
  submitLabel: string;
}) {
  const toast = useToast();
  const [values, setValues] = useState<Record<string, unknown>>(initial);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [saving, startSaving] = useTransition();

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    startSaving(async () => {
      const res = await save(values);
      setErrors(res.fieldErrors ?? {});
      if (res.message) toast(res.ok, res.message);
    });
  };

  return (
    <form onSubmit={submit} noValidate className="space-y-8">
      {sections.map((section) => (
        <fieldset key={section.section} className="rounded-2xl border border-white/10 bg-ink-2/50 p-6">
          <legend className="px-2 font-display text-base font-bold text-white">{section.section}</legend>
          {section.note && (
            <p className="mb-5 flex gap-2 rounded-lg border border-cyber/25 bg-cyber/5 px-3 py-2.5 text-xs text-text-2">
              <Info className="size-4 shrink-0 text-cyber" />
              {section.note}
            </p>
          )}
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
          {submitLabel}
        </button>
      </div>
    </form>
  );
}

export function SettingsForm({ initial }: { initial: SiteSettings }) {
  return (
    <SectionsForm
      sections={SETTINGS_FIELDS}
      initial={initial as unknown as Record<string, unknown>}
      save={saveSettings}
      submitLabel="Save settings"
    />
  );
}

export function RegionalSiteForm({ initial }: { initial: RegionalSite }) {
  return (
    <SectionsForm
      sections={REGION_FIELDS}
      initial={initial as unknown as Record<string, unknown>}
      save={(values) => saveRegionalSite(initial.slug, values)}
      submitLabel="Save page"
    />
  );
}
