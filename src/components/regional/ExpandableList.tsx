"use client";

import { ChevronDown } from "lucide-react";
import { Children, cloneElement, isValidElement, useId, useRef, useState, type ReactElement, type ReactNode } from "react";

type Props = {
  /** How many items show before "View more". */
  limit: number;
  as?: "ul" | "ol";
  className?: string;
  /** The list items (<li> elements). */
  children: ReactNode;
};

/**
 * A list that shows its first few items and folds the rest behind "View more".
 * Hidden items stay in the page (with the `hidden` attribute), so search
 * engines still read them.
 */
export function ExpandableList({ limit, as: Tag = "ul", className, children }: Props) {
  const [open, setOpen] = useState(false);
  const id = useId();
  const listRef = useRef<HTMLElement>(null);
  const items = Children.toArray(children).filter(isValidElement) as ReactElement<{ hidden?: boolean }>[];
  const extra = items.length - limit;

  const toggle = () => {
    setOpen((o) => !o);
    // Closing a long list: bring its top back into view if it scrolled away.
    if (open && listRef.current && listRef.current.getBoundingClientRect().top < 0) {
      listRef.current.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <>
      <Tag ref={listRef as never} id={id} className={`scroll-mt-28 ${className ?? ""}`}>
        {items.map((item, i) => (i < limit || open ? item : cloneElement(item, { hidden: true })))}
      </Tag>
      {extra > 0 && (
        <div className="mt-8 flex justify-center">
          <button
            type="button"
            aria-expanded={open}
            aria-controls={id}
            onClick={toggle}
            className="group inline-flex items-center gap-2 rounded-full border border-cyber/40 px-6 py-3 font-tech text-sm font-semibold tracking-[0.2em] text-cyber uppercase transition hover:border-cyber hover:bg-cyber/10 hover:text-white"
          >
            {open ? "View less" : `View more (${extra})`}
            <ChevronDown className={`size-4 transition-transform duration-300 ${open ? "rotate-180" : "group-hover:translate-y-0.5"}`} />
          </button>
        </div>
      )}
    </>
  );
}
