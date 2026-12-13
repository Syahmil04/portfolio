import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { featuredProjects, otherProjects, profile, type Project } from "@/data/profile";
import { Logo } from "@/components/Nav";
import { Reveal, Tag } from "@/components/ui";
import { AndroidButton } from "@/components/sections";

const all: Project[] = [...featuredProjects, ...otherProjects];
const withPage = all.filter((p) => p.slug && p.details);

export function generateStaticParams() {
  return withPage.map((p) => ({ slug: p.slug! }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const p = withPage.find((x) => x.slug === slug);
  if (!p) return {};
  return { title: `${p.title} — ${p.subtitle} · ${profile.name}`, description: p.details!.tagline };
}

const label = "font-mono text-[11px] uppercase tracking-[0.18em] text-muted";
const pill = "inline-flex h-9 items-center gap-1.5 rounded-full px-4 font-mono text-[11px] font-medium uppercase tracking-wider transition";

function youtubeId(url?: string) {
  if (!url) return null;
  const m = url.match(/(?:youtu\.be\/|v=|embed\/|shorts\/)([\w-]{11})/);
  return m ? m[1] : null;
}

function Shot({ g }: { g: { src: string; caption: string } }) {
  return (
    <figure>
      <a href={g.src} target="_blank" rel="noopener noreferrer" className="group block overflow-hidden rounded-[24px] border border-line bg-white">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={g.src} alt={g.caption} className="w-full transition-transform duration-500 group-hover:scale-[1.02]" />
      </a>
      <figcaption className="mt-3 font-mono text-[11px] uppercase leading-relaxed tracking-wider text-muted">{g.caption}</figcaption>
    </figure>
  );
}

function Block({ n, title, children }: { n: string; title: string; children: React.ReactNode }) {
  return (
    <Reveal as="div" className="border-t border-line py-14 sm:py-20">
      <div className="grid gap-8 md:grid-cols-[14rem_1fr]">
        <div>
          <p className={label}>
            <span className="text-accent">{n}</span> &nbsp;/&nbsp; {title}
          </p>
        </div>
        <div>{children}</div>
      </div>
    </Reveal>
  );
}

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = withPage.find((x) => x.slug === slug);
  if (!p) notFound();
  const d = p.details!;
  const vid = youtubeId(p.video);
  let n = 0;
  const num = () => String(++n).padStart(2, "0");

  return (
    <>
      <header className="mx-auto flex h-20 max-w-6xl items-center justify-between px-6 sm:px-10">
        <a href="/" aria-label="Mil — home">
          <Logo />
        </a>
        <a href="/#work" className={`${pill} border border-ink/20 hover:border-ink/50`}>
          <span aria-hidden>←</span> All projects
        </a>
      </header>

      <main className="mx-auto max-w-6xl px-6 pb-24 sm:px-10">
        {/* Intro */}
        <Reveal className="pt-10 sm:pt-16">
          <p className={label}>{p.context}</p>
          <h1 className="mt-4 text-5xl font-semibold leading-[1.02] tracking-[-0.035em] sm:text-7xl">
            {p.title}
            <span className="text-accent">.</span>
          </h1>
          <p className="mt-3 text-xl text-muted sm:text-2xl">{p.subtitle}</p>
          <p className="mt-8 max-w-2xl text-2xl font-medium leading-snug tracking-tight sm:text-[1.7rem]">{d.tagline}</p>

          <div className="mt-8 flex flex-wrap items-center gap-2.5">
            {p.award && (
              <span className="inline-flex items-center gap-2 rounded-full bg-accent-soft px-3.5 py-2 text-xs font-medium text-accent-dark">
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M8 21h8M12 17v4M7 4h10v5a5 5 0 01-10 0V4zM17 5h3v2a3 3 0 01-3 3M7 5H4v2a3 3 0 003 3" /></svg>
                {p.award}
              </span>
            )}
            {p.role && <span className="rounded-full border border-line bg-white px-3.5 py-2 text-xs">Role · {p.role}</span>}
            {d.team && <span className="rounded-full border border-line bg-white px-3.5 py-2 text-xs">{d.team}</span>}
          </div>
        </Reveal>

        {/* Hero image + overview */}
        <Reveal className="mt-14 grid gap-5 md:grid-cols-[1fr_1.1fr]">
          {p.image && (
            <div className="overflow-hidden rounded-[28px] border border-line bg-white p-2.5">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={p.image} alt={`${p.title}`} className="h-full max-h-[560px] w-full rounded-[20px] object-cover" />
            </div>
          )}
          <div className="flex flex-col justify-between rounded-[28px] border border-line bg-white p-7 sm:p-10">
            <div>
              <p className={label}>Overview</p>
              <p className="mt-5 text-lg leading-relaxed text-ink/85">{d.overview}</p>
            </div>
            {!d.hardware && !d.specs && (
              <div className="mt-6 flex flex-wrap gap-1.5">
                {p.tech.map((t) => (
                  <Tag key={t}>{t}</Tag>
                ))}
              </div>
            )}
            {(p.demo || p.download) && (
              <div className="mt-6 flex flex-wrap gap-2.5">
                {p.demo && (
                  <a href={p.demo} target="_blank" rel="noopener noreferrer" className={`${pill} bg-ink text-white hover:bg-ink/80`}>
                    Visit live site <span aria-hidden>↗</span>
                  </a>
                )}
                {p.download && <AndroidButton href={p.download} />}
              </div>
            )}
            {d.results && (
              <div className="mt-10 grid grid-cols-3 gap-4 border-t border-line pt-6">
                {d.results.map((r) => (
                  <div key={r.label}>
                    <p className="text-2xl font-semibold tracking-tight text-accent sm:text-3xl">{r.value}</p>
                    <p className="mt-1 text-xs leading-snug text-muted">{r.label}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </Reveal>

        <div className="mt-16">
          {d.problem && (
            <Block n={num()} title="The problem">
              <p className="max-w-2xl text-xl leading-snug tracking-tight">{d.problem.intro}</p>
              {d.problem.stats && (
              <div className="mt-8 grid gap-4 sm:grid-cols-3">
                {d.problem.stats.map((s) => (
                  <div key={s.label} className="rounded-2xl border border-line bg-white p-5">
                    <p className="text-3xl font-semibold tracking-tight">{s.value}</p>
                    <p className="mt-2 text-sm leading-snug text-muted">{s.label}</p>
                  </div>
                ))}
              </div>
              )}
            </Block>
          )}

          {d.steps && (
            <Block n={num()} title="How it works">
              <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {d.steps.map((s, i) => (
                  <li key={s.title} className="relative rounded-2xl border border-line bg-white p-5">
                    <span className="flex h-8 w-8 items-center justify-center rounded-full bg-accent font-mono text-xs text-white">{i + 1}</span>
                    <p className="mt-4 font-semibold tracking-tight">{s.title}</p>
                    <p className="mt-1.5 text-sm leading-relaxed text-muted">{s.text}</p>
                  </li>
                ))}
              </ol>
            </Block>
          )}

          {d.features && (
            <Block n={num()} title="Key features">
              <ul className="grid gap-x-10 gap-y-6 sm:grid-cols-2">
                {d.features.map((f) => (
                  <li key={f.title} className="border-l-2 border-accent pl-5">
                    <p className="font-semibold tracking-tight">{f.title}</p>
                    <p className="mt-1 text-sm leading-relaxed text-muted">{f.text}</p>
                  </li>
                ))}
              </ul>
            </Block>
          )}

          {(d.hardware || d.specs) && (
            <Block n={num()} title="Hardware & specs">
              <div className="grid gap-8 lg:grid-cols-2">
                {d.hardware && (
                  <div className="flex flex-wrap content-start gap-2">
                    {d.hardware.map((h) => (
                      <span key={h} className="rounded-full border border-line bg-white px-3.5 py-2 text-sm">
                        {h}
                      </span>
                    ))}
                  </div>
                )}
                {d.specs && (
                  <dl className="rounded-2xl border border-line bg-white">
                    {d.specs.map((s) => (
                      <div key={s.label} className="flex justify-between gap-6 border-b border-line px-5 py-3.5 last:border-0">
                        <dt className="font-mono text-[11px] uppercase tracking-wider text-muted">{s.label}</dt>
                        <dd className="text-right text-sm font-medium">{s.value}</dd>
                      </div>
                    ))}
                  </dl>
                )}
              </div>
              <div className="mt-6 flex flex-wrap gap-1.5">
                {p.tech.map((t) => (
                  <Tag key={t}>{t}</Tag>
                ))}
              </div>
            </Block>
          )}

          {(vid || d.gallery) && (
            <Block n={num()} title="See it in action">
              <div className="space-y-6">
                {vid && (
                  <div className="overflow-hidden rounded-[24px] border border-line bg-black">
                    <iframe
                      className="aspect-video w-full"
                      src={`https://www.youtube-nocookie.com/embed/${vid}`}
                      title={`${p.title} video`}
                      loading="lazy"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                    />
                  </div>
                )}
                {d.gallery && d.gallery.length > 0 && (
                  <>
                    <Shot g={d.gallery[0]} />
                    {d.gallery.length > 1 && (
                      <div className="grid gap-6 sm:grid-cols-2">
                        {d.gallery.slice(1).map((g) => (
                          <Shot key={g.src} g={g} />
                        ))}
                      </div>
                    )}
                  </>
                )}
              </div>
            </Block>
          )}

          {d.galleries?.map((gal) => {
            if (gal.phone) {
              return (
                <Block key={gal.title} n={num()} title={gal.title}>
                  <div className={`grid grid-cols-2 gap-x-5 gap-y-8 ${gal.items.length === 4 ? "sm:grid-cols-4" : "sm:grid-cols-3"}`}>
                    {gal.items.map((g) => (
                      <figure key={g.src}>
                        <a href={g.src} target="_blank" rel="noopener noreferrer" className="group block rounded-[28px] bg-ink p-[6px] shadow-[0_24px_40px_-24px_rgba(0,0,0,0.45)] transition-transform duration-300 hover:-translate-y-1">
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img src={g.src} alt={g.caption} className="w-full rounded-[22px]" />
                        </a>
                        <figcaption className="mt-3 text-center font-mono text-[11px] uppercase tracking-wider text-muted">{g.caption}</figcaption>
                      </figure>
                    ))}
                  </div>
                </Block>
              );
            }
            const first = gal.wideFirst ? gal.items[0] : undefined;
            const rest = gal.wideFirst ? gal.items.slice(1) : gal.items;
            const cols = rest.length % 3 === 0 ? "sm:grid-cols-3" : "sm:grid-cols-2";
            return (
              <Block key={gal.title} n={num()} title={gal.title}>
                <div className="space-y-6">
                  {first && <Shot g={first} />}
                  <div className={`grid items-start gap-6 ${cols}`}>
                    {rest.map((g) => (
                      <Shot key={g.src} g={g} />
                    ))}
                  </div>
                </div>
              </Block>
            );
          })}

          {d.next && (
            <Block n={num()} title="What's next">
              <ul className="grid gap-3 sm:grid-cols-2">
                {d.next.map((x) => (
                  <li key={x} className="flex gap-3 rounded-2xl border border-line bg-white p-4 text-sm">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                    {x}
                  </li>
                ))}
              </ul>
            </Block>
          )}
        </div>

        <Reveal className="mt-10 flex flex-col items-start justify-between gap-6 rounded-[28px] bg-ink px-7 py-10 text-white sm:flex-row sm:items-center sm:px-10">
          <p className="text-2xl font-semibold tracking-tight">Want to know more about {p.title}?</p>
          <div className="flex flex-wrap gap-2.5">
            <a href={`mailto:${profile.email}`} className={`${pill} bg-accent text-white hover:bg-accent-dark`}>
              Email me
            </a>
            <a href="/#work" className={`${pill} border border-white/25 hover:border-white/60`}>
              <span aria-hidden>←</span> All projects
            </a>
          </div>
        </Reveal>
      </main>
    </>
  );
}
