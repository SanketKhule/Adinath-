import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
import { Asterisk, Plus } from "@/components/icons";
import { featuredProject } from "@/lib/resume";

function InterfaceSketch() {
  return (
    <figure className="relative mx-auto w-full max-w-lg lg:max-w-none">
      <div
        aria-hidden="true"
        className="absolute -inset-2.5 -z-10 rounded-[1.9rem] border border-paper/10 sm:-inset-3.5"
      />
      <div className="overflow-hidden rounded-2xl border border-paper/15 bg-cream text-ink shadow-[0_40px_80px_-45px_rgba(0,0,0,0.9)]">
        <div className="flex items-center justify-between gap-3 border-b border-ink/10 bg-paper-deep px-4 py-3">
          <div className="flex gap-1.5" aria-hidden="true">
            <span className="h-2.5 w-2.5 rounded-full bg-ink/20" />
            <span className="h-2.5 w-2.5 rounded-full bg-ink/20" />
            <span className="h-2.5 w-2.5 rounded-full bg-ink/20" />
          </div>
          <span className="truncate font-mono text-[10px] uppercase tracking-[0.16em] text-ink/65">
            Patient Register
          </span>
          <span className="shrink-0 rounded-full bg-forest/10 px-2 py-0.5 font-mono text-[9px] uppercase tracking-[0.14em] text-forest">
            Tkinter
          </span>
        </div>

        <div className="p-4 sm:p-5">
          <div className="grid grid-cols-2 gap-2.5">
            <div className="rounded-lg border border-ink/10 bg-white/60 px-3 py-2.5">
              <p className="font-mono text-[9px] uppercase tracking-[0.14em] text-ink/65">
                Patient name
              </p>
              <div
                className="mt-2.5 h-1.5 w-3/4 rounded-full bg-ink/10"
                aria-hidden="true"
              />
            </div>
            <div className="rounded-lg border border-ink/10 bg-white/60 px-3 py-2.5">
              <p className="font-mono text-[9px] uppercase tracking-[0.14em] text-ink/65">
                Emergency type
              </p>
              <div
                className="mt-2.5 h-1.5 w-1/2 rounded-full bg-ink/10"
                aria-hidden="true"
              />
            </div>
          </div>

          <div className="mt-3 flex items-center gap-3">
            <div className="flex min-w-0 flex-1 items-center gap-2 rounded-lg border border-dashed border-ink/15 px-3 py-2.5">
              <span
                className="h-2 w-2 shrink-0 rounded-full bg-amber"
                aria-hidden="true"
              />
              <div
                className="h-1.5 w-1/2 rounded-full bg-ink/10"
                aria-hidden="true"
              />
            </div>
            <span className="inline-flex shrink-0 items-center gap-1.5 rounded-lg bg-forest px-3.5 py-2.5 font-mono text-[10px] uppercase tracking-[0.1em] text-paper">
              <Plus className="h-3 w-3" />
              Save record
            </span>
          </div>

          <div className="mt-5 overflow-hidden rounded-xl border border-ink/10 bg-white/55">
            <div className="grid grid-cols-[52px_1fr_72px] gap-3 border-b border-ink/10 bg-ink/[0.045] px-3 py-2 font-mono text-[9px] uppercase tracking-[0.14em] text-ink/65">
              <span>ID</span>
              <span>Patient</span>
              <span>Status</span>
            </div>
            {featuredProject.previewRows.map((row) => (
              <div
                key={row.id}
                className="grid grid-cols-[52px_1fr_72px] items-center gap-3 border-b border-ink/[0.07] px-3 py-3 last:border-b-0"
              >
                <span className="font-mono text-[10px] text-ink/65">
                  {row.id}
                </span>
                <span
                  className="block h-1.5 rounded-full bg-ink/10"
                  style={{ width: row.width }}
                  aria-hidden="true"
                />
                <span
                  className={`w-fit rounded-full px-2 py-0.5 font-mono text-[9px] uppercase tracking-[0.06em] ${
                    row.tone === "amber"
                      ? "bg-amber/30 text-ink/80"
                      : "bg-forest/10 text-forest"
                  }`}
                >
                  {row.status}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
      <figcaption className="mt-4 text-center font-mono text-[10px] uppercase tracking-[0.18em] text-paper/65">
        Illustrative interface sketch — not a live screenshot
      </figcaption>
    </figure>
  );
}

export function Project() {
  return (
    <section
      id="work"
      aria-labelledby="work-title"
      className="on-dark border-y border-ink/10 bg-ink text-paper"
    >
      <div className="relative isolate overflow-hidden">
        <div
          aria-hidden="true"
          className="bg-grid-dark absolute inset-0 -z-10 [mask-image:radial-gradient(ellipse_70%_60%_at_85%_10%,black,transparent_75%)]"
        />

        <div className="mx-auto w-full max-w-6xl px-5 py-20 sm:px-8 sm:py-28">
          <Reveal>
            <SectionHeading
              tone="dark"
              index="03"
              label="Selected work"
              id="work-title"
              title={
                <>
                  Built to make paperwork{" "}
                  <span className="font-light italic text-amber">
                    disappear.
                  </span>
                </>
              }
              description="A focused first project: a desktop application that replaces handwritten emergency registers with a structured digital workflow."
            />
          </Reveal>

          <div className="grid gap-12 lg:grid-cols-12 lg:items-center lg:gap-12">
            <div className="lg:col-span-6">
              <Reveal>
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-paper/70">
                  Featured project · {featuredProject.index}
                </p>
                <h3 className="mt-4 text-balance font-display text-3xl font-medium leading-[1.1] text-paper sm:text-4xl">
                  {featuredProject.title}
                </h3>
                <ul
                  className="mt-5 flex flex-wrap gap-2"
                  aria-label="Technologies used"
                >
                  {featuredProject.stack.map((tech) => (
                    <li
                      key={tech}
                      className="rounded-full border border-paper/15 bg-paper/[0.06] px-3 py-1 font-mono text-[11px] tracking-wide text-paper/85"
                    >
                      {tech}
                    </li>
                  ))}
                </ul>
              </Reveal>

              <ul className="mt-7 space-y-4">
                {featuredProject.highlights.map((highlight, index) => (
                  <li key={highlight}>
                    <Reveal
                      delay={0.05 * (index + 1)}
                      className="flex gap-3.5 text-base leading-relaxed text-paper/80"
                    >
                      <Asterisk className="mt-1.5 h-3.5 w-3.5 shrink-0 text-amber" />
                      <span>{highlight}</span>
                    </Reveal>
                  </li>
                ))}
              </ul>
            </div>

            <Reveal delay={0.1} className="lg:col-span-6">
              <InterfaceSketch />
            </Reveal>
          </div>

          <div className="mt-16 sm:mt-20">
            <h3 className="font-mono text-[11px] uppercase tracking-[0.2em] text-paper/70">
              How it works
            </h3>
            <ol className="mt-5 grid gap-px overflow-hidden rounded-2xl border border-paper/12 bg-paper/12 sm:grid-cols-3">
              {featuredProject.steps.map((step, index) => (
                <li key={step.index} className="bg-ink">
                  <Reveal
                    delay={index * 0.06}
                    className="flex h-full flex-col p-6 sm:p-7"
                  >
                    <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-amber">
                      Step {step.index}
                    </span>
                    <h4 className="mt-3 font-display text-2xl text-paper">
                      {step.title}
                    </h4>
                    <p className="mt-2 text-sm leading-relaxed text-paper/75">
                      {step.text}
                    </p>
                  </Reveal>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
