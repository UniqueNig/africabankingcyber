"use client";

import Image from "next/image";
import { ArrowDown, ArrowUp, ImagePlus, Loader2, Pencil, Plus, Trash2, X } from "lucide-react";
import { useEffect, useRef, useState, useTransition } from "react";
import type { CollectionConfig } from "@/lib/admin/collections";
import type { AdminItem } from "@/lib/admin/data";
import { bulkAddImages, deleteItem, moveItem, saveItem } from "@/app/admin/actions";
import { FieldInput, isPreviewable } from "./FieldInput";
import { useToast } from "./Toast";
import { uploadImage } from "./upload";

type Props = { config: CollectionConfig; items: AdminItem[] };

export function CollectionManager({ config, items }: Props) {
  const toast = useToast();
  const [editing, setEditing] = useState<AdminItem | "new" | null>(null);
  const [pending, startTransition] = useTransition();
  const [bulk, setBulk] = useState<{ done: number; total: number } | null>(null);
  const bulkRef = useRef<HTMLInputElement>(null);

  const run = (fn: () => Promise<{ ok: boolean; message?: string }>) =>
    startTransition(async () => {
      const res = await fn();
      if (res.message) toast(res.ok, res.message);
    });

  const onBulk = async (files: FileList | null) => {
    if (!files?.length || !config.bulkImageField) return;
    const list = Array.from(files);
    const folder = config.fields.find((f) => f.name === config.bulkImageField)?.folder ?? "misc";
    setBulk({ done: 0, total: list.length });
    const urls: string[] = [];
    for (const file of list) {
      try {
        urls.push(await uploadImage(file, folder));
      } catch (e) {
        toast(false, (e as Error).message);
      }
      setBulk((b) => b && { ...b, done: b.done + 1 });
    }
    setBulk(null);
    if (bulkRef.current) bulkRef.current.value = "";
    if (urls.length) run(() => bulkAddImages(config.key, urls));
  };

  return (
    <div>
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <p className="max-w-2xl text-sm text-text-3">{config.description}</p>
        <div className="flex gap-2">
          {config.bulkImageField && (
            <>
              <button
                type="button"
                onClick={() => bulkRef.current?.click()}
                disabled={Boolean(bulk)}
                className="inline-flex items-center gap-2 rounded-lg border border-white/15 px-4 py-2.5 text-sm font-semibold text-white transition hover:border-cyber disabled:opacity-60"
              >
                {bulk ? <Loader2 className="size-4 animate-spin" /> : <ImagePlus className="size-4" />}
                {bulk ? `Uploading ${bulk.done}/${bulk.total}…` : "Upload photos"}
              </button>
              <input ref={bulkRef} type="file" accept="image/*" multiple hidden onChange={(e) => onBulk(e.target.files)} />
            </>
          )}
          <button
            type="button"
            onClick={() => setEditing("new")}
            className="inline-flex items-center gap-2 rounded-lg bg-cyber px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-cyber/85"
          >
            <Plus className="size-4" /> Add {config.singular.toLowerCase()}
          </button>
        </div>
      </div>

      {items.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-white/15 p-12 text-center text-sm text-text-3">
          Nothing here yet. Click “Add {config.singular.toLowerCase()}” to create the first one.
        </div>
      ) : (
        <ul className={`divide-y divide-white/5 overflow-hidden rounded-2xl border border-white/10 bg-ink-2/50 ${pending ? "opacity-70" : ""}`}>
          {items.map((item, i) => {
            const img = config.imageField ? String(item[config.imageField] ?? "") : "";
            const yt = config.youtubeField ? String(item[config.youtubeField] ?? "") : "";
            const title = String(item[config.titleField] || `Untitled ${config.singular.toLowerCase()}`);
            const subtitle = config.subtitleField ? String(item[config.subtitleField] ?? "") : "";
            return (
              <li key={item.id} className="flex items-center gap-4 px-4 py-3">
                <span className="w-7 text-center font-tech text-xs text-text-3">{i + 1}</span>
                {(img || yt) && (
                  <span className="relative h-12 w-20 shrink-0 overflow-hidden rounded-md border border-white/10 bg-white">
                    {yt ? (
                      <Image src={`https://i.ytimg.com/vi/${yt}/mqdefault.jpg`} alt="" fill sizes="80px" className="object-cover" unoptimized />
                    ) : isPreviewable(img) ? (
                      <Image src={img} alt="" fill sizes="80px" className="object-contain" unoptimized />
                    ) : null}
                  </span>
                )}
                <div className="min-w-0 flex-1">
                  <p className="truncate font-semibold text-white">{title}</p>
                  {subtitle && <p className="truncate text-sm text-text-3">{subtitle}</p>}
                </div>
                <div className="flex shrink-0 items-center gap-1">
                  <IconButton label="Move up" disabled={i === 0 || pending} onClick={() => run(() => moveItem(config.key, item.id, "up"))}>
                    <ArrowUp className="size-4" />
                  </IconButton>
                  <IconButton label="Move down" disabled={i === items.length - 1 || pending} onClick={() => run(() => moveItem(config.key, item.id, "down"))}>
                    <ArrowDown className="size-4" />
                  </IconButton>
                  <IconButton label={`Edit ${title}`} onClick={() => setEditing(item)}>
                    <Pencil className="size-4" />
                  </IconButton>
                  <IconButton
                    label={`Delete ${title}`}
                    danger
                    disabled={pending}
                    onClick={() => {
                      if (confirm(`Delete “${title}”? This can't be undone.`)) run(() => deleteItem(config.key, item.id));
                    }}
                  >
                    <Trash2 className="size-4" />
                  </IconButton>
                </div>
              </li>
            );
          })}
        </ul>
      )}

      {editing && (
        <ItemDialog
          config={config}
          item={editing === "new" ? null : editing}
          onClose={() => setEditing(null)}
          onSaved={(msg) => {
            toast(true, msg);
            setEditing(null);
          }}
        />
      )}
    </div>
  );
}

function IconButton({
  label,
  onClick,
  disabled,
  danger,
  children,
}: {
  label: string;
  onClick: () => void;
  disabled?: boolean;
  danger?: boolean;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      aria-label={label}
      title={label}
      onClick={onClick}
      disabled={disabled}
      className={`grid size-9 place-items-center rounded-lg text-text-3 transition hover:bg-white/5 disabled:opacity-30 ${
        danger ? "hover:text-red-400" : "hover:text-white"
      }`}
    >
      {children}
    </button>
  );
}

function ItemDialog({
  config,
  item,
  onClose,
  onSaved,
}: {
  config: CollectionConfig;
  item: AdminItem | null;
  onClose: () => void;
  onSaved: (message: string) => void;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  const [values, setValues] = useState<Record<string, unknown>>(() =>
    Object.fromEntries(config.fields.map((f) => [f.name, item?.[f.name] ?? (f.type === "images" || f.type === "paragraphs" || f.type === "links" ? [] : "")])),
  );
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [message, setMessage] = useState<string | null>(null);
  const [saving, startSaving] = useTransition();

  useEffect(() => {
    ref.current?.showModal();
  }, []);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    startSaving(async () => {
      const res = await saveItem(config.key, item?.id ?? null, values);
      if (res.ok) onSaved(res.message ?? "Saved.");
      else {
        setErrors(res.fieldErrors ?? {});
        setMessage(res.message ?? null);
      }
    });
  };

  return (
    <dialog
      ref={ref}
      onClose={onClose}
      aria-labelledby="item-dialog-title"
      className="m-auto max-h-[90dvh] w-[min(94vw,640px)] overflow-hidden rounded-2xl border border-white/10 bg-ink-1 p-0 text-text-2 shadow-2xl backdrop:bg-ink-0/80 backdrop:backdrop-blur-sm"
    >
      <form onSubmit={submit} className="flex max-h-[90dvh] flex-col" noValidate>
        <div className="flex items-center justify-between border-b border-white/10 px-6 py-4">
          <h2 id="item-dialog-title" className="font-display text-lg font-bold text-white">
            {item ? `Edit ${config.singular.toLowerCase()}` : `Add ${config.singular.toLowerCase()}`}
          </h2>
          <button type="button" onClick={() => ref.current?.close()} aria-label="Close" className="grid size-9 place-items-center rounded-lg text-text-3 hover:bg-white/5 hover:text-white">
            <X className="size-5" />
          </button>
        </div>

        <div className="flex-1 space-y-5 overflow-y-auto px-6 py-5">
          {config.fields.map((f) => (
            <FieldInput key={f.name} field={f} value={values[f.name]} error={errors[f.name]} onChange={(v) => setValues((s) => ({ ...s, [f.name]: v }))} />
          ))}
        </div>

        <div className="flex items-center justify-end gap-3 border-t border-white/10 px-6 py-4">
          {message && <p className="mr-auto text-sm text-red-400">{message}</p>}
          <button type="button" onClick={() => ref.current?.close()} className="rounded-lg px-4 py-2.5 text-sm font-semibold text-text-2 hover:text-white">
            Cancel
          </button>
          <button
            type="submit"
            disabled={saving}
            className="inline-flex items-center gap-2 rounded-lg bg-cyber px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-cyber/85 disabled:opacity-60"
          >
            {saving && <Loader2 className="size-4 animate-spin" />}
            Save
          </button>
        </div>
      </form>
    </dialog>
  );
}
