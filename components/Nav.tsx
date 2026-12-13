"use client";

import { useEffect, useState } from "react";
import { profile } from "@/data/profile";

const links = [
  { id: "top", label: "Home" },
  { id: "work", label: "Work" },
  { id: "skills", label: "Skills" },
  { id: "about", label: "About" },
  { id: "contact", label: "Contact" },
];

/** Mount Kinabalu mark — the jagged granite crown */
export const MOUNTAIN_PATH =
  "M1 30 L9 22 L13 17 L15.5 12 L17 13.5 L19 7 L20.5 10 L22.5 4 L24.5 8.5 L26.5 6.5 L28.5 10 L30 8 L33 14 L37 20 L47 30 Z";

export function Mark({ size = 34 }: { size?: number }) {
  return (
    <svg width={size * 1.5} height={size} viewBox="0 0 48 32" aria-hidden className="block">
      <path d={MOUNTAIN_PATH} style={{ fill: "var(--accent)" }} />
      {/* granite ridges */}
      <path d="M22.5 4 L21 14 L18 22 M28.5 10 L28 18" fill="none" stroke="#fff" strokeOpacity="0.45" strokeWidth="1.1" strokeLinecap="round" />
    </svg>
  );
}

export function Logo() {
  return (
    <span className="group inline-flex items-end gap-1.5">
      <span className="transition-transform duration-500 group-hover:-translate-y-0.5">
        <Mark size={26} />
      </span>
      <span className="text-[22px] font-semibold leading-none tracking-[-0.04em] text-ink">
        Mil<span className="text-accent">.</span>
      </span>
    </span>
  );
}

export function TopBar() {
  return (
    <header className="absolute inset-x-0 top-0 z-40">
      <div className="mx-auto flex h-20 max-w-6xl items-center justify-between px-6 sm:px-10">
        <a href="#top" aria-label="Mil — home">
          <Logo />
        </a>
        <div className="flex items-center gap-2">
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-ink/15 bg-white text-[13px] font-bold text-ink transition hover:border-ink/40"
          >
            in
          </a>
          <a
            href={profile.resume}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-9 items-center gap-1.5 rounded-full bg-accent px-4 font-mono text-[11px] font-medium uppercase tracking-wider text-white transition hover:bg-accent-dark"
          >
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M12 4v11m0 0l-4-4m4 4l4-4M5 20h14" /></svg>
            Resume
          </a>
        </div>
      </div>
    </header>
  );
}

export function BottomNav() {
  const [active, setActive] = useState("top");

  useEffect(() => {
    const els = links.map((l) => document.getElementById(l.id)).filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id);
        });
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <nav className="fixed inset-x-0 bottom-5 z-50 flex justify-center px-4">
      <ul className="flex items-center gap-1 rounded-full bg-ink/85 p-1.5 shadow-[0_10px_30px_-10px_rgba(0,0,0,0.5)] backdrop-blur-md">
        {links.map((l) => (
          <li key={l.id}>
            <a
              href={`#${l.id}`}
              className={`block rounded-full px-2.5 py-2 font-mono text-[10px] uppercase tracking-wider transition-colors sm:px-4 sm:text-[10.5px] ${
                active === l.id ? "bg-white/15 text-white" : "text-white/50 hover:text-white/90"
              }`}
            >
              {l.label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
