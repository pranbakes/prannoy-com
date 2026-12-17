"use client";

import { useId, useState } from "react";

const SHOWN_ON_PHONES = 5;

/**
 * One list on the shelf. Wide screens always show all of it. Phones show
 * the first five, with a button for the rest.
 */
export default function ShelfList({
  items,
  noun,
}: {
  items: { name: string; aside?: string; href?: string | null }[];
  noun: string;
}) {
  const [open, setOpen] = useState(false);
  const id = useId();
  const isLong = items.length > SHOWN_ON_PHONES;

  return (
    <>
      <ul id={id}>
        {items.map(({ name, aside, href }, i) => {
          const row = "flex flex-wrap items-baseline gap-x-2.5 py-[9px]";
          const content = (
            <>
              <span
                className={`font-serif text-row leading-[1.3] ${
                  href
                    ? "underline decoration-maroon/45 decoration-1 underline-offset-4 group-hover:text-maroon group-hover:decoration-maroon"
                    : ""
                }`}
              >
                {name}
              </span>
              {aside && (
                <span className="text-label leading-[1.5] text-muted">
                  {aside}
                </span>
              )}
            </>
          );
          return (
            <li
              key={name}
              className={`border-t border-rule ${
                !open && i >= SHOWN_ON_PHONES ? "max-md:hidden" : ""
              }`}
            >
              {href ? (
                <a href={href} className={`group ${row}`}>
                  {content}
                </a>
              ) : (
                <div className={row}>{content}</div>
              )}
            </li>
          );
        })}
      </ul>
      {isLong && (
        <button
          type="button"
          aria-expanded={open}
          aria-controls={id}
          onClick={() => setOpen(!open)}
          className="min-h-[44px] w-full border-t border-rule text-left text-[16px] font-medium text-maroon underline underline-offset-[3px] hover:text-ink md:hidden"
        >
          {open ? "Show fewer" : `Show all ${items.length} ${noun}`}
        </button>
      )}
    </>
  );
}
