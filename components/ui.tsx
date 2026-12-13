"use client";

import { useEffect, useRef, useState } from "react";
import { techIcons } from "@/data/profile";

export function Reveal({
  children,
  className = "",
  delay = 0,
  as: Tag = "div",
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  as?: "div" | "li" | "article";
}) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add("is-visible");
          io.disconnect();
        }
      },
      { threshold: 0.1 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    <Tag ref={ref as any} className={`reveal ${className}`} style={{ transitionDelay: `${delay}ms` }}>
      {children}
    </Tag>
  );
}

export function Section({
  id,
  index,
  label,
  title,
  children,
}: {
  id: string;
  index: string;
  label: string;
  title: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className="mx-auto max-w-6xl px-6 py-24 sm:px-10 sm:py-32">
      <Reveal>
        <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted">
          <span className="text-accent">{index}</span> &nbsp;/&nbsp; {label}
        </p>
        <h2 className="mt-4 max-w-3xl text-4xl font-semibold leading-[1.05] tracking-tight sm:text-5xl">{title}</h2>
      </Reveal>
      <div className="mt-14">{children}</div>
    </section>
  );
}

/** Brand logo for a tool/language, falls back to a letter tile */
export function TechLogo({ name, size = 18 }: { name: string; size?: number }) {
  const icon = techIcons[name];
  if (!icon) return null;
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img src={`/icons/${icon}.svg`} alt="" width={size} height={size} draggable={false} style={{ width: size, height: size }} className="shrink-0 object-contain" />
  );
}

export function Tag({ children }: { children: string }) {
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full border border-line bg-white px-3 py-1 text-xs text-ink/80">
      <TechLogo name={children} size={14} />
      {children}
    </span>
  );
}

/** Types out each word, pauses, deletes, moves on */
export function RotatingWord({ words }: { words: string[] }) {
  const [i, setI] = useState(0);
  const [text, setText] = useState(words[0]);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const word = words[i % words.length];
    let t: ReturnType<typeof setTimeout>;
    if (!deleting && text === word) {
      t = setTimeout(() => setDeleting(true), 2000);
    } else if (deleting && text === "") {
      setDeleting(false);
      setI((n) => n + 1);
    } else {
      t = setTimeout(
        () => setText(deleting ? word.slice(0, text.length - 1) : word.slice(0, text.length + 1)),
        deleting ? 45 : 95
      );
    }
    return () => clearTimeout(t);
  }, [text, deleting, i, words]);

  return (
    <span className="whitespace-nowrap text-accent">
      {text}
      <span className="caret ml-0.5 inline-block h-[0.85em] w-[3px] translate-y-[0.08em] bg-accent" />
    </span>
  );
}
