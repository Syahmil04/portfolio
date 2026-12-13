"use client";

import { useEffect, useState } from "react";
import type { Certification } from "@/data/profile";

const pill = "inline-flex h-9 items-center gap-1.5 rounded-full px-4 font-mono text-[11px] font-medium uppercase tracking-wider transition";

export default function Certifications({ items }: { items: Certification[] }) {
  const [open, setOpen] = useState<Certification | null>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(null);
    document.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [open]);

  return (
    <>
      <ul className="mt-4 space-y-2.5">
        {items.map((c) => (
          <li key={c.name}>
            <button
              type="button"
              onClick={() => (c.image ? setOpen(c) : c.link && window.open(c.link, "_blank", "noopener"))}
              className="group flex w-full items-center gap-4 rounded-2xl border border-line bg-white px-4 py-3.5 text-left transition-all duration-300 hover:translate-x-1 hover:border-accent/40 hover:shadow-[0_14px_30px_-18px_rgba(0,0,0,0.3)]"
            >
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-paper">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={`/icons/${c.icon}.svg`} alt="" width={22} height={22} className="h-[22px] w-[22px] object-contain" />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block text-sm font-medium leading-snug">{c.name}</span>
                <span className="mt-0.5 block font-mono text-[10.5px] uppercase tracking-wider text-muted">
                  {c.issuer} · {c.year}
                </span>
              </span>
              <span className="shrink-0 font-mono text-[10px] uppercase tracking-wider text-muted transition-colors group-hover:text-accent">
                View ↗
              </span>
            </button>
          </li>
        ))}
      </ul>

      {open && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={open.name}
          onClick={() => setOpen(null)}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-ink/70 p-4 backdrop-blur-sm sm:p-8"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="flex max-h-full w-full max-w-4xl flex-col overflow-hidden rounded-[24px] bg-white shadow-2xl"
          >
            <div className="flex items-start justify-between gap-4 border-b border-line px-5 py-4 sm:px-6">
              <div className="min-w-0">
                <p className="font-medium leading-snug">{open.name}</p>
                <p className="mt-0.5 font-mono text-[10.5px] uppercase tracking-wider text-muted">
                  {open.issuer} · {open.year}
                </p>
              </div>
              <button
                type="button"
                aria-label="Close"
                onClick={() => setOpen(null)}
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-line text-ink/70 transition hover:border-ink/40 hover:text-ink"
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round"><path d="M6 6l12 12M18 6L6 18" /></svg>
              </button>
            </div>
            <div className="min-h-0 flex-1 overflow-auto bg-paper p-3 sm:p-5">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={open.image} alt={`${open.name} certificate`} className="mx-auto max-h-[65vh] w-auto rounded-lg shadow-sm" />
            </div>
            {open.link && (
              <div className="flex justify-end border-t border-line px-5 py-4 sm:px-6">
                <a href={open.link} target="_blank" rel="noopener noreferrer" className={`${pill} bg-accent text-white hover:bg-accent-dark`}>
                  Verify credential ↗
                </a>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
}
