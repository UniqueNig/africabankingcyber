"use client";

import { ChevronDown } from "lucide-react";
import { useId, useState } from "react";

/**
 * Shows the first paragraph and folds the rest behind "Read more". The hidden
 * paragraphs stay in the page, so search engines still read them.
 */
export function ReadMore({ paragraphs }: { paragraphs: string[] }) {
  const [open, setOpen] = useState(false);
  const id = useId();
  const [first, ...rest] = paragraphs;

  return (
    <div className="text-base leading-relaxed text-text-2 sm:text-lg">
      <p>{first}</p>
      {rest.length > 0 && (
        <>
          <div
            id={id}
            className={`grid transition-[grid-template-rows,opacity] duration-500 ease-cyber ${open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}
            inert={!open}
          >
            <div className="overflow-hidden">
              <div className="space-y-5 pt-5">
                {rest.map((p, i) => (
                  <p key={i}>{p}</p>
                ))}
              </div>
            </div>
          </div>
          <button
            type="button"
            aria-expanded={open}
            aria-controls={id}
            onClick={() => setOpen((o) => !o)}
            className="group mt-6 inline-flex items-center gap-2 font-tech text-sm font-semibold tracking-[0.2em] text-cyber uppercase transition hover:text-cyber-2"
          >
            {open ? "Read less" : "Read more"}
            <ChevronDown className={`size-4 transition-transform duration-300 ${open ? "rotate-180" : "group-hover:translate-y-0.5"}`} />
          </button>
        </>
      )}
    </div>
  );
}
