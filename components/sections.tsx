import {
  profile,
  stats,
  about,
  featuredProjects,
  otherProjects,
  skills,
  softSkills,
  techIcons,
  certifications,
  awards,
  education,
  experience,
  leadership,
  type Project,
} from "@/data/profile";
import { Reveal, Section, Tag, TechLogo, RotatingWord } from "./ui";
import Lanyard from "./Lanyard";
import Certifications from "./Certifications";

const Arrow = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M7 17L17 7M9 7h8v8" /></svg>
);

/** Small line icons for the "Also good at" skills */
function SkillIcon({ name }: { name: string }) {
  const paths: Record<string, React.ReactNode> = {
    pen: <path d="M12 20h9M16.5 3.5a2.1 2.1 0 013 3L7 19l-4 1 1-4z" />,
    layout: (
      <>
        <rect x="3" y="3" width="18" height="18" rx="2" />
        <path d="M3 9h18M9 21V9" />
      </>
    ),
    database: (
      <>
        <ellipse cx="12" cy="5" rx="8" ry="3" />
        <path d="M4 5v14c0 1.7 3.6 3 8 3s8-1.3 8-3V5M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3" />
      </>
    ),
    flow: (
      <>
        <rect x="3" y="3" width="7" height="6" rx="1.5" />
        <rect x="14" y="15" width="7" height="6" rx="1.5" />
        <path d="M6.5 9v3a3 3 0 003 3h4.5" />
      </>
    ),
    chat: <path d="M21 12a8 8 0 01-11.6 7.1L4 20l1-4.6A8 8 0 1121 12z" />,
    users: (
      <>
        <circle cx="9" cy="8" r="3.5" />
        <path d="M2.5 20a6.5 6.5 0 0113 0M16 4.5a3.5 3.5 0 010 7M18 14a6 6 0 013.5 6" />
      </>
    ),
    bulb: <path d="M9 18h6M10 21h4M12 3a6 6 0 00-3.5 10.9c.6.5 1 1.2 1 2.1h5c0-.9.4-1.6 1-2.1A6 6 0 0012 3z" />,
    clock: (
      <>
        <circle cx="12" cy="12" r="9" />
        <path d="M12 7v5l3 2" />
      </>
    ),
    refresh: <path d="M21 12a9 9 0 01-15.5 6.2M3 12a9 9 0 0115.5-6.2M18.5 2v4h-4M5.5 22v-4h4" />,
  };
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      {paths[name]}
    </svg>
  );
}

const pill = "inline-flex h-9 items-center gap-1.5 rounded-full px-4 font-mono text-[11px] font-medium uppercase tracking-wider transition";

/* ───────────── Hero ───────────── */
export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden">
      <div className="relative">
      <div className="relative z-10 mx-auto grid min-h-[100svh] max-w-6xl md:grid-cols-[1.15fr_1fr]">
        <div className="flex flex-col justify-center px-6 pb-6 pt-32 sm:px-10 md:pb-24">
          <Reveal>
            <h1 className="max-w-[16ch] text-[2.6rem] font-semibold leading-[1.02] tracking-[-0.035em] sm:text-6xl lg:text-[4.2rem]">
              {profile.headline} <RotatingWord words={profile.rotatingWords} />
            </h1>
            <p className="mt-6 max-w-md text-[15px] leading-relaxed text-muted">{profile.tagline}</p>

            <div className="mt-8 flex flex-wrap gap-2.5">
              <a href="#work" className={`${pill} bg-accent text-white hover:bg-accent-dark`}>
                View work
              </a>
              <a href="#about" className={`${pill} border border-ink/20 text-ink hover:border-ink/50`}>
                About me
              </a>
            </div>

            <p className="mt-8 flex items-center gap-5 font-mono text-[10px] uppercase tracking-[0.16em] text-muted">
              <span className="inline-flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-accent" /> Drag the pass
              </span>
              <span>Click to flip</span>
            </p>
          </Reveal>
        </div>

        <div className="relative h-[540px] md:h-auto">
          <Lanyard />
        </div>
      </div>
      </div>

      {/* stats */}
      <div className="mx-auto max-w-6xl px-6 pb-10 sm:px-10">
        <Reveal className="grid grid-cols-2 border-y border-line md:grid-cols-4">
          {stats.map((s, i) => (
            <div key={s.label} className={`py-6 ${i % 2 ? "border-l border-line pl-6" : ""} ${i === 2 ? "md:border-l md:border-line md:pl-6" : ""} ${i ? "md:pl-6" : ""}`}>
              <p className="text-3xl font-semibold tracking-tight sm:text-4xl">{s.value}</p>
              <p className="mt-1 font-mono text-[10.5px] uppercase tracking-wider text-muted">{s.label}</p>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  );
}

/* ───────────── Logo marquee ───────────── */
export function Marquee() {
  const names = Array.from(new Set(Object.keys(techIcons))).filter(
    (n, i, arr) => arr.findIndex((m) => techIcons[m] === techIcons[n]) === i
  );
  const row = [...names, ...names];
  return (
    <div className="marquee-wrap marquee-mask overflow-hidden py-6">
      <div className="marquee flex w-max gap-3">
        {row.map((n, i) => (
          <span key={i} className="inline-flex items-center gap-2.5 rounded-full border border-line bg-white px-4 py-2.5 text-sm text-ink/80">
            <TechLogo name={n} size={20} />
            {n}
          </span>
        ))}
      </div>
    </div>
  );
}

/* ───────────── Work ───────────── */
export function AndroidButton({ href, dark = false }: { href: string; dark?: boolean }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`${pill} border ${dark ? "border-white/25 hover:border-white/60" : "border-ink/20 hover:border-ink/50"}`}
    >
      <svg width="14" height="14" viewBox="0 0 24 24" fill="#3DDC84" aria-hidden>
        <path d="M17.6 9.48l1.84-3.18a.37.37 0 10-.64-.37l-1.87 3.23a11.4 11.4 0 00-9.86 0L5.2 5.93a.37.37 0 10-.64.37L6.4 9.48A10.8 10.8 0 001 18h22a10.8 10.8 0 00-5.4-8.52zM7 15.25a1.25 1.25 0 110-2.5 1.25 1.25 0 010 2.5zm10 0a1.25 1.25 0 110-2.5 1.25 1.25 0 010 2.5z" />
      </svg>
      Try on Android
    </a>
  );
}

function ProjectLinks({ p }: { p: Project }) {
  const readMore = p.details && p.slug ? `/projects/${p.slug}` : undefined;
  // a project with its own page shows the video there instead of on the card
  const video = readMore ? undefined : p.video;
  if (!p.demo && !p.repo && !video && !readMore && !p.download) return null;
  return (
    <div className="mt-6 flex flex-wrap gap-2.5">
      {p.demo && (
        <a href={p.demo} target="_blank" rel="noopener noreferrer" className={`${pill} bg-ink text-white hover:bg-ink/80`}>
          Visit site <Arrow />
        </a>
      )}
      {readMore && (
        <a href={readMore} className={`${pill} ${p.demo ? "border border-ink/20 hover:border-ink/50" : "bg-ink text-white hover:bg-ink/80"}`}>
          Read more <span aria-hidden>→</span>
        </a>
      )}
      {p.download && <AndroidButton href={p.download} />}
      {video && (
        <a href={video} target="_blank" rel="noopener noreferrer" className={`${pill} ${p.demo ? "border border-ink/20 hover:border-ink/50" : "bg-ink text-white hover:bg-ink/80"}`}>
          <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor" aria-hidden><path d="M7 4.5v15l13-7.5z" /></svg>
          Watch video
        </a>
      )}
      {p.repo && (
        <a href={p.repo} target="_blank" rel="noopener noreferrer" className={`${pill} border border-ink/20 hover:border-ink/50`}>
          Code <Arrow />
        </a>
      )}
    </div>
  );
}

/** Project cover — becomes a link to the live site when there is one */
function Cover({ p, children }: { p: Project; children: React.ReactNode }) {
  const cls = `relative block min-h-64 overflow-hidden rounded-[20px] bg-gradient-to-br ${p.accent} bg-paper`;
  const page = p.details && p.slug ? `/projects/${p.slug}` : undefined;
  if (!p.demo && page) {
    return (
      <a href={page} aria-label={`Read more about ${p.title}`} className={cls}>
        {children}
      </a>
    );
  }
  const href = p.demo ?? p.video;
  return href ? (
    <a href={href} target="_blank" rel="noopener noreferrer" aria-label={p.demo ? `Open ${p.title} website` : `Watch ${p.title} video`} className={cls}>
      {children}
    </a>
  ) : (
    <div className={cls}>{children}</div>
  );
}

function FeaturedCard({ p, index }: { p: Project; index: number }) {
  return (
    <Reveal as="article" className="group grid gap-2 rounded-[28px] border border-line bg-white p-2.5 transition-shadow duration-500 hover:shadow-[0_30px_60px_-30px_rgba(0,0,0,0.25)] md:grid-cols-[1fr_1.1fr]">
      <Cover p={p}>
        {p.image ? (
          <>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={p.image} alt={`${p.title} screenshot`} className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]" style={{ objectPosition: p.imagePosition ?? "50% 40%" }} />
          </>
        ) : (
          <>
            <div className="halftone-soft absolute inset-0" />
            <div className="absolute inset-0 flex flex-col justify-between p-6">
              <span className="font-mono text-[11px] tracking-wider text-ink/50">0{index + 1}</span>
              <p className="text-5xl font-semibold tracking-tight text-ink/90 transition-transform duration-700 group-hover:-translate-y-1 sm:text-6xl">
                {p.title}
              </p>
            </div>
          </>
        )}
      </Cover>

      <div className="p-5 sm:p-8">
        <p className="font-mono text-[10.5px] uppercase tracking-wider text-muted">{p.context}</p>
        <h3 className="mt-2 text-2xl font-semibold tracking-tight">
          {p.title} <span className="text-muted">— {p.subtitle}</span>
        </h3>
        {p.award && (
          <p className="mt-4 inline-flex items-center gap-2 rounded-full bg-accent-soft px-3 py-1.5 text-xs font-medium text-accent-dark">
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M8 21h8M12 17v4M7 4h10v5a5 5 0 01-10 0V4zM17 5h3v2a3 3 0 01-3 3M7 5H4v2a3 3 0 003 3" /></svg>
            {p.award}
          </p>
        )}
        <p className="mt-4 leading-relaxed text-ink/80">{p.description}</p>
        <ul className="mt-4 space-y-2 text-sm text-muted">
          {p.highlights.map((h) => (
            <li key={h} className="flex gap-3">
              <span className="mt-[7px] h-1 w-1 shrink-0 rounded-full bg-accent" />
              {h}
            </li>
          ))}
        </ul>
        {p.role && (
          <p className="mt-4 text-sm">
            <span className="font-mono text-[10.5px] uppercase tracking-wider text-muted">Role&nbsp;&nbsp;</span>
            {p.role}
          </p>
        )}
        <div className="mt-5 flex flex-wrap gap-1.5">
          {p.tech.map((t) => (
            <Tag key={t}>{t}</Tag>
          ))}
        </div>
        <ProjectLinks p={p} />
      </div>
    </Reveal>
  );
}

export function Work() {
  return (
    <Section id="work" index="01" label="Selected work" title={<>Projects I&apos;ve built — a few of them <span className="text-accent">won awards</span>.</>}>
      <div className="space-y-5">
        {featuredProjects.map((p, i) => (
          <FeaturedCard key={p.title} p={p} index={i} />
        ))}
      </div>

      <div className="mt-5 grid gap-5 md:grid-cols-3">
        {otherProjects.map((p, i) => (
          <Reveal as="article" key={p.title} delay={i * 80} className="group flex flex-col rounded-[24px] border border-line bg-white p-6 transition-shadow duration-500 hover:shadow-[0_30px_60px_-30px_rgba(0,0,0,0.25)]">
            <div className="flex items-center justify-between">
              <span className="font-mono text-[11px] text-muted">0{i + 4}</span>
              <span className="text-ink/30 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent">
                <Arrow />
              </span>
            </div>
            <h4 className="mt-6 text-xl font-semibold tracking-tight">{p.title}</h4>
            <p className="text-sm text-muted">{p.subtitle}</p>
            <p className="mt-3 flex-1 text-sm leading-relaxed text-ink/75">{p.description}</p>
            <p className="mt-4 font-mono text-[10px] uppercase tracking-wider text-muted">{p.context}</p>
            <div className="mt-3 flex flex-wrap gap-1.5">
              {p.tech.map((t) => (
                <Tag key={t}>{t}</Tag>
              ))}
            </div>
            <ProjectLinks p={p} />
          </Reveal>
        ))}
      </div>
    </Section>
  );
}

/* ───────────── Skills ───────────── */
export function Skills() {
  return (
    <Section id="skills" index="02" label="Toolkit" title={<>The languages and tools I <span className="text-accent">build with</span>.</>}>
      <div className="grid gap-5 lg:grid-cols-2">
        {skills.map((g, gi) => (
          <Reveal key={g.group} delay={(gi % 2) * 80} className="rounded-[24px] border border-line bg-white p-6">
            <div className="flex items-baseline justify-between">
              <p className="font-semibold">{g.group}</p>
              <span className="font-mono text-[10.5px] text-muted">{String(g.items.length).padStart(2, "0")}</span>
            </div>
            <ul className="mt-5 grid grid-cols-3 gap-2.5 sm:grid-cols-4">
              {g.items.map((it) => (
                <li
                  key={it}
                  className="group flex aspect-square flex-col items-center justify-center gap-2.5 rounded-2xl border border-line bg-paper/60 p-2 transition-all duration-300 hover:-translate-y-1 hover:-rotate-2 hover:border-accent/40 hover:bg-white hover:shadow-[0_14px_30px_-14px_rgba(0,0,0,0.3)]"
                >
                  <span className="transition-transform duration-300 group-hover:scale-110">
                    <TechLogo name={it} size={38} />
                  </span>
                  <span className="text-center font-mono text-[10px] leading-tight text-ink/70">{it}</span>
                </li>
              ))}
            </ul>
          </Reveal>
        ))}
      </div>

      <Reveal className="mt-14">
        <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-muted">Also good at</p>
        <div className="mt-4 grid gap-5 lg:grid-cols-[4fr_5fr]">
          {softSkills.map((g) => (
            <div key={g.group} className="rounded-[24px] border border-line bg-white p-6">
              <div className="flex items-baseline justify-between">
                <p className="font-semibold">{g.group}</p>
                <span className="font-mono text-[10.5px] text-muted">{String(g.items.length).padStart(2, "0")}</span>
              </div>
              <ul className={`mt-5 grid grid-cols-2 gap-2.5 ${g.items.length > 4 ? "sm:grid-cols-3" : ""}`}>
                {g.items.map((it) => (
                  <li
                    key={it.name}
                    className="group flex items-center gap-3 rounded-2xl border border-line bg-paper/60 p-3 transition-all duration-300 hover:-translate-y-0.5 hover:border-accent/40 hover:bg-white hover:shadow-[0_14px_30px_-16px_rgba(0,0,0,0.3)]"
                  >
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-accent-soft text-accent transition-colors duration-300 group-hover:bg-accent group-hover:text-white">
                      <SkillIcon name={it.icon} />
                    </span>
                    <span className="text-sm font-medium leading-tight">{it.name}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Reveal>
    </Section>
  );
}

/* ───────────── Achievements ───────────── */
export function Achievements() {
  return (
    <Section id="achievements" index="03" label="Recognition" title={<>Awards &amp; certifications.</>}>
      <div className="grid gap-14 lg:grid-cols-[1.35fr_1fr]">
        <Reveal>
          <ul className="border-t border-line">
            {awards.map((a) => (
              <li key={a.title + a.year} className="group grid grid-cols-[5.5rem_1fr] gap-4 border-b border-line py-5 transition-colors hover:bg-white/60 sm:grid-cols-[7rem_1fr]">
                <span className="pl-1 font-mono text-xs text-accent">{a.year}</span>
                <div>
                  <p className="font-medium tracking-tight">{a.title}</p>
                  <p className="mt-0.5 text-sm text-muted">{a.detail}</p>
                </div>
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal delay={100}>
          <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-muted">Certifications</p>
          <Certifications items={certifications} />
        </Reveal>
      </div>
    </Section>
  );
}

/* ───────────── About & journey ───────────── */
function Entry({
  period,
  title,
  place,
  logo,
  logoFill,
  logoBg,
  children,
}: {
  period: string;
  title: string;
  place: string;
  logo?: string;
  logoFill?: boolean;
  logoBg?: string;
  children?: React.ReactNode;
}) {
  return (
    <li className="grid gap-1 border-b border-line py-5 sm:grid-cols-[9rem_1fr] sm:gap-6">
      <span className="font-mono text-[11px] uppercase tracking-wider text-muted">{period}</span>
      <div className="flex gap-4">
        {logo && (
          <span className={`flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-line bg-white ${logoFill ? "" : "p-1.5"}`} style={logoBg ? { background: logoBg } : undefined}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={logo} alt="" className={`h-full w-full ${logoFill ? "object-cover" : "object-contain"}`} />
          </span>
        )}
        <div className="min-w-0">
          <p className="font-medium tracking-tight">{title}</p>
          <p className="text-sm text-accent-dark">{place}</p>
          {children}
        </div>
      </div>
    </li>
  );
}

export function About() {
  return (
    <Section id="about" index="04" label="About" title={<>A bit about <span className="text-accent">me</span>.</>}>
      <Reveal className="grid gap-8 md:grid-cols-[1.4fr_1fr]">
        <p className="text-2xl font-medium leading-snug tracking-tight sm:text-[1.7rem]">{about[0]}</p>
        <div className="space-y-4 leading-relaxed text-muted">
          {about.slice(1).map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </div>
      </Reveal>

      <div className="mt-20 grid gap-14 lg:grid-cols-2">
        <Reveal>
          <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-muted">Education</p>
          <ul className="mt-3 border-t border-line">
            {education.map((e) => (
              <Entry key={e.title} {...e}>
                <p className="mt-1.5 text-sm text-muted">{e.detail}</p>
              </Entry>
            ))}
          </ul>
        </Reveal>

        <Reveal delay={100}>
          <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-muted">Experience</p>
          <ul className="mt-3 border-t border-line">
            {experience.map((e) => (
              <Entry key={e.title} {...e}>
                <ul className="mt-2 space-y-1 text-sm text-muted">
                  {e.points.map((pt) => (
                    <li key={pt}>{pt}</li>
                  ))}
                </ul>
              </Entry>
            ))}
          </ul>
        </Reveal>
      </div>

      <Reveal className="mt-14">
        <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-muted">Leadership &amp; involvement</p>
        <ul className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {leadership.map((l) => (
            <li
              key={l.role + l.event}
              className="group relative flex flex-col overflow-hidden rounded-[22px] border border-line bg-white p-5 transition-all duration-300 hover:-translate-y-1 hover:border-accent/40 hover:shadow-[0_20px_40px_-24px_rgba(0,0,0,0.35)]"
            >
              <span className="absolute inset-x-0 top-0 h-1 origin-left scale-x-0 bg-accent transition-transform duration-500 group-hover:scale-x-100" />
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs text-accent">{l.year}</span>
                <span className="rounded-full bg-accent-soft px-2.5 py-1 font-mono text-[9.5px] uppercase tracking-wider text-accent-dark">{l.type}</span>
              </div>
              <p className="mt-5 font-semibold leading-snug tracking-tight">{l.role}</p>
              <p className="mt-1 text-sm leading-snug text-muted">{l.event}</p>
            </li>
          ))}
        </ul>
      </Reveal>
    </Section>
  );
}

/* ───────────── Contact ───────────── */
export function Contact() {
  return (
    <section id="contact" className="mx-auto max-w-6xl px-6 pb-16 pt-24 sm:px-10 sm:pt-32">
      <Reveal className="relative overflow-hidden rounded-[32px] bg-ink px-7 py-16 text-white sm:px-14 sm:py-20">
        <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-accent/40 blur-3xl" />
        <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-white/50">
          <span className="text-accent">05</span> &nbsp;/&nbsp; Contact
        </p>
        <h2 className="mt-5 max-w-2xl text-4xl font-semibold leading-[1.05] tracking-tight sm:text-6xl">
          Looking for an intern? Let&apos;s talk.
        </h2>
        <div className="mt-8 flex flex-col items-start gap-4 sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-10">
          <a
            href={`mailto:${profile.email}`}
            className="break-all text-lg text-white/80 underline decoration-accent decoration-2 underline-offset-8 transition-colors hover:text-white sm:text-2xl"
          >
            {profile.email}
          </a>
          {profile.phone && (
            <a
              href={profile.phoneLink}
              className="text-lg text-white/80 underline decoration-accent decoration-2 underline-offset-8 transition-colors hover:text-white sm:text-2xl"
            >
              {profile.phone}
            </a>
          )}
        </div>
        <div className="mt-10 flex flex-wrap gap-2.5">
          <a href={`mailto:${profile.email}`} className={`${pill} bg-accent text-white hover:bg-accent-dark`}>
            Email me <Arrow />
          </a>
          {profile.phone && (
            <a href={profile.phoneLink} className={`${pill} border border-white/25 hover:border-white/60`}>
              Call me <Arrow />
            </a>
          )}
          <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className={`${pill} border border-white/25 hover:border-white/60`}>
            LinkedIn <Arrow />
          </a>
          {profile.github && (
            <a href={profile.github} target="_blank" rel="noopener noreferrer" className={`${pill} border border-white/25 hover:border-white/60`}>
              GitHub <Arrow />
            </a>
          )}
          <a href={profile.resume} target="_blank" rel="noopener noreferrer" className={`${pill} border border-white/25 hover:border-white/60`}>
            Resume <Arrow />
          </a>
        </div>
      </Reveal>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="mx-auto flex max-w-6xl flex-col justify-between gap-2 px-6 pb-28 pt-4 font-mono text-[10.5px] uppercase tracking-wider text-muted sm:flex-row sm:px-10">
      <p>© {new Date().getFullYear()} {profile.name}</p>
      <p>{profile.location}</p>
    </footer>
  );
}
