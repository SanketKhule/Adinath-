import { Reveal } from "@/components/reveal";
import {
  ArrowDown,
  ArrowUpRight,
  Asterisk,
  Download,
  MapPin,
} from "@/components/icons";
import { profile } from "@/lib/resume";

const snapshotRows = [
  { label: "Based in", value: profile.location },
  { label: "Education", value: "MBA — Marketing, 2026" },
  { label: "Core stack", value: "Python · SQL · Power BI" },
  { label: "Languages", value: "Hindi · Marathi · English" },
];

export function Hero() {
  return (
    <section
      id="top"
      aria-labelledby="hero-title"
      className="relative isolate overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="bg-grid absolute inset-0 -z-10 [mask-image:radial-gradient(ellipse_85%_75%_at_18%_0%,black,transparent_78%)]"
      />

      <div className="mx-auto flex w-full max-w-6xl flex-col justify-center px-5 pb-16 pt-10 sm:px-8 sm:pb-24 sm:pt-16 lg:min-h-[calc(100svh-4.5rem)] lg:pt-14">
        <div className="grid items-center gap-14 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-7">
            <Reveal>
              <p className="inline-flex max-w-full items-start gap-2.5 rounded-2xl border border-forest/20 bg-forest/[0.06] px-3.5 py-2 font-mono text-[10px] uppercase leading-[1.6] tracking-[0.16em] text-forest sm:items-center sm:rounded-full sm:text-[11px]">
                <span
                  className="relative mt-[5px] flex h-2 w-2 shrink-0 sm:mt-0"
                  aria-hidden="true"
                >
                  <span className="pulse-ring absolute inline-flex h-full w-full rounded-full bg-forest/50" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-forest" />
                </span>
                <span>{profile.availability}</span>
              </p>
            </Reveal>

            <Reveal delay={0.06}>
              <h1
                id="hero-title"
                className="mt-7 font-display text-[clamp(3.3rem,12vw,7.5rem)] font-medium leading-[0.9] tracking-[-0.035em] text-ink"
              >
                Adinath
                <br />
                <span className="font-light italic text-forest">
                  Nannavare
                </span>
                <Asterisk
                  className="ml-2 inline-block h-5 w-5 align-top text-amber sm:ml-3 sm:h-7 sm:w-7 lg:h-8 lg:w-8"
                  aria-hidden="true"
                />
              </h1>
            </Reveal>

            <Reveal delay={0.12}>
              <p className="mt-7 flex flex-wrap items-center gap-x-3 gap-y-1.5 font-mono text-[10px] uppercase tracking-[0.2em] text-ink-soft sm:text-[11px]">
                <span>{profile.role}</span>
                <Asterisk className="h-2.5 w-2.5 text-amber" />
                <span>{profile.focus}</span>
                <Asterisk className="h-2.5 w-2.5 text-amber" />
                <span>MBA, Marketing</span>
              </p>
            </Reveal>

            <Reveal delay={0.18}>
              <p className="mt-5 max-w-xl text-pretty text-base leading-relaxed text-ink-soft sm:text-lg sm:leading-8">
                I build practical software — like a{" "}
                <strong className="font-semibold text-ink">
                  hospital emergency records system
                </strong>{" "}
                and dashboard-driven tools — and bring an MBA lens for business
                and data to every project.
              </p>
            </Reveal>

            <Reveal delay={0.24}>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
                <a
                  href="#work"
                  className="group inline-flex h-12 items-center justify-center gap-2 rounded-full bg-ink px-6 text-sm font-medium text-paper shadow-[0_14px_30px_-16px_rgba(19,21,16,0.7)] transition-colors hover:bg-forest"
                >
                  View selected work
                  <ArrowDown className="h-4 w-4 transition-transform duration-300 group-hover:translate-y-0.5" />
                </a>
                <a
                  href={profile.cvUrl}
                  download
                  className="group inline-flex h-12 items-center justify-center gap-2 rounded-full border border-ink/20 px-6 text-sm font-medium text-ink transition-colors hover:border-ink/45 hover:bg-white/50"
                >
                  <Download className="h-4 w-4 text-forest transition-transform duration-300 group-hover:translate-y-0.5" />
                  Download CV
                </a>
              </div>
            </Reveal>

            <Reveal delay={0.3}>
              <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-ink-soft">
                <span className="inline-flex items-center gap-2">
                  <MapPin className="h-4 w-4 text-forest" />
                  {profile.shortLocation}
                </span>
                <a
                  href={profile.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-1.5 font-medium text-ink underline decoration-ink/25 underline-offset-4 transition-colors hover:text-forest hover:decoration-forest"
                >
                  LinkedIn
                  <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </a>
              </div>
            </Reveal>
          </div>

          <div className="relative lg:col-span-5">
            <div
              aria-hidden="true"
              className="absolute -right-5 -top-9 z-0 h-36 w-36 rounded-full bg-amber sm:-right-8 sm:h-44 sm:w-44"
            />
            <div
              aria-hidden="true"
              className="absolute -left-5 -top-5 z-0 hidden h-20 w-20 rounded-[1.5rem] border-[6px] border-forest/90 sm:block"
            />

            <Reveal delay={0.15} y={28} className="relative z-10">
              <figure className="mx-auto w-full max-w-md lg:max-w-none">
                <div className="rounded-[1.75rem] border border-ink/10 bg-cream p-6 shadow-[0_30px_70px_-40px_rgba(19,21,16,0.5)] sm:p-7">
                  <div className="flex items-center justify-between gap-4 font-mono text-[10px] uppercase tracking-[0.2em] text-ink/65">
                    <span>Profile snapshot</span>
                    <span className="text-forest">№ 018</span>
                  </div>

                  <div className="mt-6 flex items-center gap-4">
                    <div
                      className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-forest font-display text-2xl font-medium italic text-paper"
                      aria-hidden="true"
                    >
                      {profile.initials}
                    </div>
                    <div>
                      <p className="font-display text-2xl leading-tight text-ink">
                        Adinath Nannavare
                      </p>
                      <p className="mt-1 text-sm text-ink-soft">
                        Software Developer · Data &amp; Analytics
                      </p>
                    </div>
                  </div>

                  <dl className="mt-7 border-y border-dashed border-ink/15 text-sm">
                    {snapshotRows.map((row) => (
                      <div
                        key={row.label}
                        className="grid grid-cols-[88px_1fr] gap-4 border-b border-dashed border-ink/15 py-3.5 last:border-b-0"
                      >
                        <dt className="font-mono text-[10px] uppercase leading-5 tracking-[0.16em] text-ink/65">
                          {row.label}
                        </dt>
                        <dd className="leading-relaxed text-ink">
                          {row.value}
                        </dd>
                      </div>
                    ))}
                  </dl>

                  <div className="mt-6 flex items-center justify-between gap-4 rounded-2xl bg-forest/[0.07] px-4 py-3.5">
                    <p className="text-xs leading-relaxed text-forest sm:text-[13px]">
                      <span className="font-semibold">Currently</span> — seeking
                      an entry-level Software Developer role.
                    </p>
                    <Asterisk className="h-4 w-4 shrink-0 text-amber" />
                  </div>
                </div>

                <figcaption className="mt-4 flex items-center justify-between gap-4 font-mono text-[10px] uppercase tracking-[0.2em] text-ink/65">
                  <span>Fig. 01 — Profile at a glance</span>
                  <span className="hidden sm:inline">Portfolio · 2026</span>
                </figcaption>
              </figure>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
