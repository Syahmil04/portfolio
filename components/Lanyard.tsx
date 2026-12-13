"use client";

import { useEffect, useRef, useState } from "react";
import { profile } from "@/data/profile";

/*
  A 2D lanyard: the strap is a verlet rope (a chain of points with
  gravity + distance constraints), the card hangs from the last point.
  Drag the card to swing it, click (without dragging) to flip it.
*/

type Pt = { x: number; y: number; px: number; py: number };

const SEGMENTS = 12;
const GRAVITY = 0.55;
const DAMPING = 0.982;
const ITERATIONS = 24;
const CARD_PIVOT = 170; // px from the clip to the card's centre of mass
const STRAP_TEXT = "SYAFIQ ✿ UMSKAL ✿ PORTFOLIO ✿ ".repeat(6);

export default function Lanyard() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const strapRef = useRef<SVGPathElement>(null);
  const strapEdgeRef = useRef<SVGPathElement>(null);
  const textPathRef = useRef<SVGPathElement>(null);
  const pinRef = useRef<HTMLDivElement>(null);
  const [flipped, setFlipped] = useState(false);

  const sim = useRef({
    pts: [] as Pt[],
    segLen: 18,
    anchor: { x: 0, y: -12 },
    dragging: false,
    target: { x: 0, y: 0 },
    grab: { x: 0, y: 0 },
    down: { x: 0, y: 0, t: 0 },
    rot: 0,
    theta: 0,
    omega: 0,
    vPrev: { x: 0, y: 0 },
    moved: false,
  });

  useEffect(() => {
    const wrap = wrapRef.current!;
    const s = sim.current;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const layout = () => {
      const w = wrap.clientWidth;
      const h = wrap.clientHeight;
      s.anchor.x = w / 2;
      s.segLen = Math.max(10, Math.min(18, (h - 380) / SEGMENTS));
      if (s.pts.length === 0) {
        // start slightly swung out so it drops in with a swing
        s.pts = Array.from({ length: SEGMENTS + 1 }, (_, i) => {
          const x = s.anchor.x + i * 4;
          const y = s.anchor.y + i * s.segLen * 0.9;
          return { x, y, px: x, py: y };
        });
      }
      s.pts[0].x = s.pts[0].px = s.anchor.x;
    };
    layout();
    const ro = new ResizeObserver(layout);
    ro.observe(wrap);

    const step = (time: number) => {
      const { pts, segLen } = s;
      const last = pts.length - 1;

      // integrate
      for (let i = 1; i < pts.length; i++) {
        const p = pts[i];
        const vx = (p.x - p.px) * DAMPING;
        const vy = (p.y - p.py) * DAMPING;
        p.px = p.x;
        p.py = p.y;
        p.x += vx;
        p.y += vy + GRAVITY;
      }
      // gentle idle breeze
      if (!s.dragging && !reduce) pts[last].x += Math.sin(time / 900) * 0.04;

      // dragging: ease the card toward the pointer
      if (s.dragging) {
        const max = segLen * SEGMENTS;
        const tx = s.target.x - s.anchor.x;
        const ty = s.target.y - s.anchor.y;
        const dist = Math.hypot(tx, ty);
        if (dist > max) {
          s.target.x = s.anchor.x + (tx / dist) * max;
          s.target.y = s.anchor.y + (ty / dist) * max;
        }
        const c = pts[last];
        c.x += (s.target.x - c.x) * 0.35;
        c.y += (s.target.y - c.y) * 0.35;
      }

      // constraints
      for (let k = 0; k < ITERATIONS; k++) {
        pts[0].x = s.anchor.x;
        pts[0].y = s.anchor.y;
        for (let i = 0; i < last; i++) {
          const a = pts[i];
          const b = pts[i + 1];
          const dx = b.x - a.x;
          const dy = b.y - a.y;
          const d = Math.hypot(dx, dy) || 0.0001;
          if (d <= segLen) continue; // rope can go slack, never stretch
          // inverse masses: anchor is fixed, the card is heavy,
          // and a dragged card doesn't give at all
          const ima = i === 0 ? 0 : 1;
          const imb = i + 1 === last ? (s.dragging ? 0 : 0.25) : 1;
          const sum = ima + imb;
          if (sum === 0) continue;
          const diff = (d - segLen) / d / sum;
          a.x += dx * diff * ima;
          a.y += dy * diff * ima;
          b.x -= dx * diff * imb;
          b.y -= dy * diff * imb;
        }
      }

      // card swings on its clip like a pendulum, driven by the clip's
      // acceleration: it lags when pulled, overshoots, then hangs straight
      const c = pts[last];
      const vx = c.x - c.px;
      const vy = c.y - c.py;
      const ax = Math.max(-4, Math.min(4, vx - s.vPrev.x));
      const ay = Math.max(-4, Math.min(4, vy - s.vPrev.y));
      s.vPrev = { x: vx, y: vy };
      const th = s.theta;
      const alpha = (ax * Math.cos(th) - (GRAVITY - ay) * Math.sin(th)) / CARD_PIVOT;
      s.omega = (s.omega + alpha) * 0.955;
      s.theta = Math.max(-1.4, Math.min(1.4, th + s.omega));
      s.rot = (s.theta * 180) / Math.PI;
    };

    const render = () => {
      const { pts } = s;
      const c = pts[pts.length - 1];
      // smooth path through the points
      let d = `M ${pts[0].x} ${pts[0].y}`;
      for (let i = 1; i < pts.length - 1; i++) {
        const mx = (pts[i].x + pts[i + 1].x) / 2;
        const my = (pts[i].y + pts[i + 1].y) / 2;
        d += ` Q ${pts[i].x} ${pts[i].y} ${mx} ${my}`;
      }
      d += ` L ${c.x} ${c.y}`;
      strapRef.current?.setAttribute("d", d);
      strapEdgeRef.current?.setAttribute("d", d);
      textPathRef.current?.setAttribute("d", d);
      if (cardRef.current) {
        cardRef.current.style.transform = `translate(${c.x}px, ${c.y}px) rotate(${s.rot}deg)`;
      }
      if (pinRef.current) {
        pinRef.current.style.transform = `translate(${s.anchor.x}px, ${Math.max(s.anchor.y, 0)}px)`;
      }
    };

    // fixed-timestep loop so it feels the same on 60Hz and 120Hz screens
    let raf = 0;
    let lastT = performance.now();
    let acc = 0;
    const STEP = 1000 / 60;
    const loop = (t: number) => {
      acc += Math.min(100, t - lastT);
      lastT = t;
      while (acc >= STEP) {
        step(t);
        acc -= STEP;
      }
      render();
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
    };
  }, []);

  /* ── pointer handling ── */
  const local = (e: React.PointerEvent) => {
    const r = wrapRef.current!.getBoundingClientRect();
    return { x: e.clientX - r.left, y: e.clientY - r.top };
  };

  const onDown = (e: React.PointerEvent) => {
    const s = sim.current;
    const p = local(e);
    const c = s.pts[s.pts.length - 1];
    s.dragging = true;
    s.moved = false;
    s.grab = { x: p.x - c.x, y: p.y - c.y };
    s.target = { x: c.x, y: c.y };
    s.down = { x: e.clientX, y: e.clientY, t: performance.now() };
    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
  };

  const onMove = (e: React.PointerEvent) => {
    const s = sim.current;
    if (!s.dragging) return;
    const p = local(e);
    s.target = { x: p.x - s.grab.x, y: p.y - s.grab.y };
    if (Math.hypot(e.clientX - s.down.x, e.clientY - s.down.y) > 6) s.moved = true;
  };

  const onUp = (e: React.PointerEvent) => {
    const s = sim.current;
    if (!s.dragging) return;
    s.dragging = false;
    if (!s.moved && performance.now() - s.down.t < 400) setFlipped((f) => !f);
  };

  const onEnter = () => {
    // a little nudge when the cursor touches the card
    const s = sim.current;
    if (s.dragging || s.pts.length === 0) return;
    s.omega += 0.035;
  };

  return (
    <div ref={wrapRef} className="relative h-full w-full select-none">
      {/* strap */}
      <svg className="pointer-events-none absolute inset-0 h-full w-full overflow-visible" aria-hidden>
        <path ref={strapEdgeRef} fill="none" style={{ stroke: "var(--strap-edge)" }} strokeWidth="24" strokeLinecap="round" />
        <path ref={strapRef} fill="none" style={{ stroke: "var(--accent)" }} strokeWidth="20" strokeLinecap="round" />
        <path ref={textPathRef} id="strap-path" fill="none" stroke="none" />
        <text style={{ fill: "var(--strap-text)" }} fontSize="8.5" fontFamily="var(--font-geist-mono), monospace" letterSpacing="2" dy="3">
          <textPath href="#strap-path" startOffset="18">
            {STRAP_TEXT}
          </textPath>
        </text>
      </svg>

      {/* ceiling pin */}
      <div ref={pinRef} className="pointer-events-none absolute left-0 top-0">
        <div className="-ml-4 h-3 w-8 rounded-b-md bg-ink/80" />
      </div>

      {/* card */}
      <div ref={cardRef} className="absolute left-0 top-0 will-change-transform" style={{ transformOrigin: "0 0" }}>
        <div className="-ml-[120px]" style={{ perspective: "1200px" }}>
          {/* clasp */}
          <div className="relative mx-auto h-[22px] w-[18px]">
            <div className="absolute inset-x-0 top-0 h-[22px] rounded-[6px] border-[3px] border-zinc-400 bg-gradient-to-b from-zinc-200 to-zinc-400 shadow-sm" />
            <div className="absolute left-1/2 top-[6px] h-2 w-[6px] -translate-x-1/2 rounded-full bg-zinc-500/70" />
          </div>

          <div
            role="button"
            tabIndex={0}
            aria-label="ID card — drag to swing, click to flip"
            onPointerDown={onDown}
            onPointerMove={onMove}
            onPointerUp={onUp}
            onPointerCancel={onUp}
            onPointerEnter={onEnter}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                setFlipped((f) => !f);
              }
            }}
            className="relative -mt-[6px] h-[340px] w-[240px] cursor-grab touch-none outline-none active:cursor-grabbing focus-visible:ring-2 focus-visible:ring-accent/60 rounded-[18px]"
          >
            <div
              className="relative h-full w-full transition-transform duration-[800ms] ease-[cubic-bezier(.2,.8,.2,1)]"
              style={{ transformStyle: "preserve-3d", transform: `rotateY(${flipped ? 180 : 0}deg)` }}
            >
              <CardFront />
              <CardBack />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Slot() {
  return <div className="mx-auto mt-3 h-[7px] w-12 rounded-full bg-zinc-200 shadow-inner" />;
}

function CardFront() {
  return (
    <div
      className="absolute inset-0 flex flex-col rounded-[18px] border border-black/5 bg-white p-5 shadow-[0_30px_60px_-20px_rgba(0,0,0,0.35)]"
      style={{ backfaceVisibility: "hidden" }}
    >
      <Slot />
      <div className="mt-3 flex justify-between font-mono text-[9px] tracking-wider text-zinc-400">
        <span>PORTFOLIO / {new Date().getFullYear()}</span>
        <span>NO. 01</span>
      </div>
      <p className="mt-2 text-center text-[19px] font-bold tracking-tight text-ink">{profile.name.split(" ").slice(1).join(" ")}</p>

      <div className={`mx-auto mt-2 overflow-hidden ${profile.photo ? "h-[150px] w-full" : "h-[118px] w-[118px] rounded-xl bg-zinc-100"}`}>
        {profile.photo ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={profile.photo}
            alt={profile.fullName}
            draggable={false}
            className="h-full w-full object-contain object-bottom mix-blend-multiply"
            style={{ transform: "scale(1.22)", transformOrigin: "50% 100%" }}
          />
        ) : (
          <div className="halftone flex h-full w-full items-center justify-center">
            <span className="rounded-lg bg-white/90 px-2 py-1 text-3xl font-bold tracking-tight text-ink">{profile.initials}</span>
          </div>
        )}
      </div>

      <p className="mt-1.5 text-center text-[17px] font-bold leading-tight text-ink">{profile.cardRole}</p>
      <p className="text-center text-[11px] text-zinc-500">Business Computing</p>

      <div className="mt-auto flex items-end justify-between">
        <span className="font-mono text-[9px] tracking-wider text-zinc-400">{profile.cardId}</span>
        <div className="barcode h-6 w-16" />
      </div>
    </div>
  );
}

function CardBack() {
  return (
    <div
      className="absolute inset-0 flex flex-col rounded-[18px] border border-black/5 bg-white p-5 shadow-[0_30px_60px_-20px_rgba(0,0,0,0.35)]"
      style={{ backfaceVisibility: "hidden", transform: "rotateY(180deg)" }}
    >
      <Slot />
      <div className="mt-3 flex justify-between font-mono text-[9px] tracking-wider text-zinc-400">
        <span>WHAT I DO</span>
        <span>NO. 02</span>
      </div>
      <div className="halftone mt-3 h-[44px] rounded-xl" />
      <ul className="mt-3">
        {profile.cardBack.map((l, i) => (
          <li key={l} className="flex items-baseline gap-2.5 border-b border-zinc-100 py-[4.5px] last:border-0">
            <span className="font-mono text-[9px] text-accent">0{i + 1}</span>
            <span className="text-[15px] font-semibold leading-tight tracking-tight text-ink">{l}</span>
          </li>
        ))}
      </ul>
      <div className="mt-auto flex items-end justify-between">
        <span className="font-mono text-[9px] tracking-wider text-zinc-400">{profile.location.split(",").slice(0, 2).join(",").toUpperCase()}</span>
        <span className="h-3 w-3 rounded-full bg-accent" />
      </div>
    </div>
  );
}
