"use client";

import Image from "next/image";
import { ArrowDown, ArrowUp, ImagePlus, Loader2, Plus, Trash2 } from "lucide-react";
import { useId, useRef, useState } from "react";
import type { Field } from "@/lib/admin/collections";
import { uploadImage } from "./upload";

export const inputClass =
  "w-full rounded-lg border border-white/10 bg-ink-0/60 px-3.5 py-2.5 text-sm text-white placeholder:text-text-3/60 outline-none transition focus:border-cyber focus:ring-2 focus:ring-cyber/30";

type Props = {
  field: Field;
  value: unknown;
  error?: string;
  onChange: (value: unknown) => void;
};

export function FieldInput({ field, value, error, onChange }: Props) {
  const id = useId();
  const describedBy = [field.help && `${id}-help`, error && `${id}-err`].filter(Boolean).join(" ") || undefined;
  const common = { id, "aria-invalid": Boolean(error), "aria-describedby": describedBy };

  let control: React.ReactNode;
  switch (field.type) {
    case "textarea":
      control = (
        <textarea {...common} rows={4} className={inputClass} placeholder={field.placeholder} value={String(value ?? "")} onChange={(e) => onChange(e.target.value)} />
      );
      break;
    case "select":
      control = (
        <select {...common} className={inputClass} value={String(value ?? "")} onChange={(e) => onChange(e.target.value)}>
          <option value="">Choose…</option>
          {field.options?.map((o) => (
            <option key={o.value} value={o.value}>
              {o.label}
            </option>
          ))}
        </select>
      );
      break;
    case "image":
      control = <ImageInput folder={field.folder ?? "misc"} value={(value as string) ?? ""} onChange={onChange} inputId={id} />;
      break;
    case "images":
      control = <ImagesInput folder={field.folder ?? "misc"} value={(value as string[]) ?? []} onChange={onChange} />;
      break;
    case "paragraphs":
      control = <ParagraphsInput value={(value as string[]) ?? []} onChange={onChange} />;
      break;
    case "links":
      control = <LinksInput value={(value as { label: string; url: string }[]) ?? []} onChange={onChange} />;
      break;
    case "lines":
    case "youtubeList":
      control = <LinesInput {...common} value={(value as string[]) ?? []} onChange={onChange} placeholder={field.type === "youtubeList" ? "https://youtu.be/…" : undefined} />;
      break;
    case "items":
      control = (
        <PairsInput
          value={(value as Record<string, string>[]) ?? []}
          onChange={onChange}
          keys={["title", "text"]}
          labels={["Heading", "Text"]}
          multiline
          addLabel="Add card"
        />
      );
      break;
    case "stats":
      control = (
        <PairsInput
          value={(value as Record<string, string>[]) ?? []}
          onChange={onChange}
          keys={["value", "label"]}
          labels={["Number (e.g. 300+)", "Label (e.g. Attendees)"]}
          addLabel="Add figure"
        />
      );
      break;
    case "groups":
      control = <GroupsInput value={(value as { title: string; items: string[] }[]) ?? []} onChange={onChange} />;
      break;
    case "boolean":
      control = (
        <label className="inline-flex cursor-pointer items-center gap-3">
          <input {...common} type="checkbox" className="peer sr-only" checked={Boolean(value)} onChange={(e) => onChange(e.target.checked)} />
          <span className="relative h-6 w-11 rounded-full bg-white/15 transition peer-checked:bg-cyber peer-focus-visible:ring-2 peer-focus-visible:ring-cyber/50 after:absolute after:top-0.5 after:left-0.5 after:size-5 after:rounded-full after:bg-white after:transition peer-checked:after:translate-x-5" />
          <span className="text-sm text-text-2">{value ? "On" : "Off"}</span>
        </label>
      );
      break;
    default:
      control = (
        <input
          {...common}
          type={field.type === "url" ? "url" : field.type === "email" ? "email" : field.type === "number" ? "number" : field.type === "date" ? "date" : "text"}
          className={inputClass}
          placeholder={field.placeholder}
          value={String(value ?? "")}
          onChange={(e) => onChange(e.target.value)}
        />
      );
  }

  return (
    <div>
      <label htmlFor={id} className="mb-1.5 flex items-center gap-1 text-sm font-semibold text-white">
        {field.label}
        {field.required && <span className="text-cyber" aria-hidden>*</span>}
      </label>
      {control}
      {field.help && (
        <p id={`${id}-help`} className="mt-1.5 text-xs text-text-3">
          {field.help}
        </p>
      )}
      {error && (
        <p id={`${id}-err`} className="mt-1.5 text-xs font-medium text-red-400">
          {error}
        </p>
      )}
    </div>
  );
}

/* ------------------------------------------------------------------ */

/** Only preview values next/image can actually load (half-typed paths would throw). */
export function isPreviewable(src: string) {
  return /^\/[\w\-./]+\.\w+$/.test(src) || src.startsWith("https://res.cloudinary.com/");
}

function Thumb({ src }: { src: string }) {
  return (
    <span className="relative block size-20 shrink-0 overflow-hidden rounded-lg border border-white/10 bg-white">
      <Image src={src} alt="" fill sizes="80px" className="object-contain" unoptimized />
    </span>
  );
}

export function ImageInput({
  value,
  onChange,
  folder,
  inputId,
}: {
  value: string;
  onChange: (v: string) => void;
  folder: string;
  inputId?: string;
}) {
  const fileRef = useRef<HTMLInputElement>(null);
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState<string | null>(null);

  const onFile = async (file?: File) => {
    if (!file) return;
    setBusy(true);
    setErr(null);
    try {
      onChange(await uploadImage(file, folder));
    } catch (e) {
      setErr((e as Error).message);
    } finally {
      setBusy(false);
      if (fileRef.current) fileRef.current.value = "";
    }
  };

  return (
    <div className="flex gap-3">
      {isPreviewable(value) ? (
        <Thumb src={value} />
      ) : (
        <span className="grid size-20 shrink-0 place-items-center rounded-lg border border-dashed border-white/15 text-text-3">
          <ImagePlus className="size-6" />
        </span>
      )}
      <div className="min-w-0 flex-1 space-y-2">
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => fileRef.current?.click()}
            disabled={busy}
            className="inline-flex items-center gap-2 rounded-lg bg-cyber px-3.5 py-2 text-sm font-semibold text-white transition hover:bg-cyber/85 disabled:opacity-60"
          >
            {busy ? <Loader2 className="size-4 animate-spin" /> : <ImagePlus className="size-4" />}
            {busy ? "Uploading…" : value ? "Replace" : "Upload"}
          </button>
          {value && (
            <button
              type="button"
              onClick={() => onChange("")}
              className="inline-flex items-center gap-2 rounded-lg border border-white/10 px-3.5 py-2 text-sm text-text-2 transition hover:border-red-400 hover:text-red-300"
            >
              <Trash2 className="size-4" /> Remove
            </button>
          )}
        </div>
        <input
          id={inputId}
          className={inputClass}
          placeholder="Image path, e.g. /gallery/event-01.webp"
          value={value}
          onChange={(e) => onChange(e.target.value)}
        />
        {err && <p className="text-xs font-medium text-red-400">{err}</p>}
        <input ref={fileRef} type="file" accept="image/*" hidden onChange={(e) => onFile(e.target.files?.[0])} />
      </div>
    </div>
  );
}

function ListControls({
  index,
  length,
  onMove,
  onRemove,
}: {
  index: number;
  length: number;
  onMove: (from: number, to: number) => void;
  onRemove: () => void;
}) {
  const btn = "grid size-8 place-items-center rounded-md border border-white/10 text-text-3 transition hover:text-white disabled:opacity-30";
  return (
    <div className="flex shrink-0 flex-col gap-1">
      <button type="button" className={btn} disabled={index === 0} onClick={() => onMove(index, index - 1)} aria-label="Move up">
        <ArrowUp className="size-3.5" />
      </button>
      <button type="button" className={btn} disabled={index === length - 1} onClick={() => onMove(index, index + 1)} aria-label="Move down">
        <ArrowDown className="size-3.5" />
      </button>
      <button type="button" className={`${btn} hover:border-red-400 hover:text-red-300`} onClick={onRemove} aria-label="Remove">
        <Trash2 className="size-3.5" />
      </button>
    </div>
  );
}

function move<T>(list: T[], from: number, to: number) {
  const next = [...list];
  const [item] = next.splice(from, 1);
  next.splice(to, 0, item);
  return next;
}

function AddButton({ onClick, children }: { onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="inline-flex items-center gap-2 rounded-lg border border-dashed border-white/20 px-3.5 py-2 text-sm text-text-2 transition hover:border-cyber hover:text-white"
    >
      <Plus className="size-4" /> {children}
    </button>
  );
}

function ImagesInput({ value, onChange, folder }: { value: string[]; onChange: (v: string[]) => void; folder: string }) {
  return (
    <div className="space-y-3">
      {value.map((src, i) => (
        <div key={i} className="flex gap-3 rounded-xl border border-white/10 p-3">
          <div className="flex-1">
            <ImageInput folder={folder} value={src} onChange={(v) => onChange(value.map((x, j) => (j === i ? v : x)))} />
          </div>
          <ListControls index={i} length={value.length} onMove={(a, b) => onChange(move(value, a, b))} onRemove={() => onChange(value.filter((_, j) => j !== i))} />
        </div>
      ))}
      <AddButton onClick={() => onChange([...value, ""])}>Add image</AddButton>
    </div>
  );
}

function ParagraphsInput({ value, onChange }: { value: string[]; onChange: (v: string[]) => void }) {
  return (
    <div className="space-y-3">
      {value.map((p, i) => (
        <div key={i} className="flex gap-3">
          <textarea
            rows={4}
            className={inputClass}
            value={p}
            aria-label={`Paragraph ${i + 1}`}
            onChange={(e) => onChange(value.map((x, j) => (j === i ? e.target.value : x)))}
          />
          <ListControls index={i} length={value.length} onMove={(a, b) => onChange(move(value, a, b))} onRemove={() => onChange(value.filter((_, j) => j !== i))} />
        </div>
      ))}
      <AddButton onClick={() => onChange([...value, ""])}>Add paragraph</AddButton>
    </div>
  );
}

function LinksInput({
  value,
  onChange,
}: {
  value: { label: string; url: string }[];
  onChange: (v: { label: string; url: string }[]) => void;
}) {
  const set = (i: number, patch: Partial<{ label: string; url: string }>) =>
    onChange(value.map((x, j) => (j === i ? { ...x, ...patch } : x)));
  return (
    <div className="space-y-3">
      {value.map((l, i) => (
        <div key={i} className="flex items-start gap-3">
          <input className={`${inputClass} max-w-40`} placeholder="LinkedIn" aria-label="Label" value={l.label} onChange={(e) => set(i, { label: e.target.value })} />
          <input className={inputClass} placeholder="https://…" aria-label="Link" value={l.url} onChange={(e) => set(i, { url: e.target.value })} />
          <ListControls index={i} length={value.length} onMove={(a, b) => onChange(move(value, a, b))} onRemove={() => onChange(value.filter((_, j) => j !== i))} />
        </div>
      ))}
      <AddButton onClick={() => onChange([...value, { label: "", url: "" }])}>Add link</AddButton>
    </div>
  );
}

/** A list edited as one textarea, one entry per line. Blank lines are dropped on save. */
function LinesInput({
  value,
  onChange,
  placeholder,
  ...rest
}: {
  value: string[];
  onChange: (v: string[]) => void;
  placeholder?: string;
  id?: string;
  "aria-invalid"?: boolean;
  "aria-describedby"?: string;
}) {
  const count = value.filter((x) => x.trim()).length;
  return (
    <div>
      <textarea
        {...rest}
        rows={Math.min(14, Math.max(4, value.length + 1))}
        className={`${inputClass} font-mono text-[13px] leading-6`}
        placeholder={placeholder}
        value={value.join("\n")}
        onChange={(e) => onChange(e.target.value.split("\n"))}
      />
      <p className="mt-1 text-right text-xs text-text-3">{count} {count === 1 ? "entry" : "entries"}</p>
    </div>
  );
}

/** List of two-field cards: { title, text } or { value, label }. */
function PairsInput({
  value,
  onChange,
  keys,
  labels,
  multiline = false,
  addLabel,
}: {
  value: Record<string, string>[];
  onChange: (v: Record<string, string>[]) => void;
  keys: [string, string];
  labels: [string, string];
  multiline?: boolean;
  addLabel: string;
}) {
  const [a, b] = keys;
  const set = (i: number, key: string, v: string) => onChange(value.map((x, j) => (j === i ? { ...x, [key]: v } : x)));
  return (
    <div className="space-y-3">
      {value.map((item, i) => (
        <div key={i} className="flex gap-3 rounded-xl border border-white/10 p-3">
          <span className="pt-2.5 font-tech text-xs text-text-3">{String(i + 1).padStart(2, "0")}</span>
          <div className={multiline ? "flex-1 space-y-2" : "grid flex-1 gap-2 sm:grid-cols-[10rem_1fr]"}>
            <input className={inputClass} aria-label={`${labels[0]} ${i + 1}`} placeholder={labels[0]} value={item[a] ?? ""} onChange={(e) => set(i, a, e.target.value)} />
            {multiline ? (
              <textarea rows={3} className={inputClass} aria-label={`${labels[1]} ${i + 1}`} placeholder={labels[1]} value={item[b] ?? ""} onChange={(e) => set(i, b, e.target.value)} />
            ) : (
              <input className={inputClass} aria-label={`${labels[1]} ${i + 1}`} placeholder={labels[1]} value={item[b] ?? ""} onChange={(e) => set(i, b, e.target.value)} />
            )}
          </div>
          <ListControls index={i} length={value.length} onMove={(x, y) => onChange(move(value, x, y))} onRemove={() => onChange(value.filter((_, j) => j !== i))} />
        </div>
      ))}
      <AddButton onClick={() => onChange([...value, { [a]: "", [b]: "" }])}>{addLabel}</AddButton>
    </div>
  );
}

/** List of named groups, each with a one-per-line list of entries. */
function GroupsInput({
  value,
  onChange,
}: {
  value: { title: string; items: string[] }[];
  onChange: (v: { title: string; items: string[] }[]) => void;
}) {
  const set = (i: number, patch: Partial<{ title: string; items: string[] }>) =>
    onChange(value.map((x, j) => (j === i ? { ...x, ...patch } : x)));
  return (
    <div className="space-y-3">
      {value.map((g, i) => (
        <div key={i} className="flex gap-3 rounded-xl border border-white/10 p-3">
          <span className="pt-2.5 font-tech text-xs text-text-3">{String(i + 1).padStart(2, "0")}</span>
          <div className="flex-1 space-y-2">
            <input className={inputClass} aria-label={`Category ${i + 1} name`} placeholder="Category name" value={g.title} onChange={(e) => set(i, { title: e.target.value })} />
            <LinesInput value={g.items} onChange={(items) => set(i, { items })} placeholder="One entry per line" aria-describedby={undefined} />
          </div>
          <ListControls index={i} length={value.length} onMove={(x, y) => onChange(move(value, x, y))} onRemove={() => onChange(value.filter((_, j) => j !== i))} />
        </div>
      ))}
      <AddButton onClick={() => onChange([...value, { title: "", items: [] }])}>Add category</AddButton>
    </div>
  );
}
