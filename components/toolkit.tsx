import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
import { skillGroups, type SkillGroup } from "@/lib/resume";

const chartBars = [34, 52, 44, 68, 58, 82, 100];

function ChartMotif() {
  return (
    <div aria-hidden="true" className="flex h-9 items-end gap-1.5">
      {chartBars.map((height, index) => (
        <span
          key={height}
          className={`w-1.5 rounded-full ${
            index === chartBars.length - 1 ? "bg-amber" : "bg-forest/25"
          }`}
          style={{ height: `${height}%` }}
        />
      ))}
    </div>
  );
}

function SkillCard({ group }: { group: SkillGroup }) {
  if (group.wide) {
    return (
      <article className="flex h-full flex-col gap-5 rounded-2xl border border-ink/10 bg-white/45 p-6 sm:p-7 lg:flex-row lg:items-center lg:justify-between lg:gap-10">
        <div className="flex items-center gap-4 lg:shrink-0">
          <span className="font-mono text-[10px] tracking-[0.2em] text-forest">
            {group.index}
          </span>
          <h3 className="font-display text-2xl text-ink">{group.title}</h3>
        </div>
        <ul className="flex flex-wrap gap-2">
          {group.items.map((item) => (
            <li
              key={item}
              className="rounded-full border border-ink/10 bg-paper px-3.5 py-1.5 text-sm text-ink-soft"
            >
              {item}
            </li>
          ))}
        </ul>
      </article>
    );
  }

  return (
    <article
      className={`flex h-full flex-col rounded-2xl border p-6 transition-colors duration-300 sm:p-7 ${
        group.featured
          ? "border-ink bg-ink text-paper"
          : "border-ink/10 bg-white/45 hover:border-ink/25 hover:bg-white/70"
      }`}
    >
      <div className="flex items-start justify-between gap-4">
        <span
          className={`font-mono text-[10px] tracking-[0.2em] ${
            group.featured ? "text-amber" : "text-forest"
          }`}
        >
          {group.index}
        </span>
        {group.chart ? <ChartMotif /> : null}
      </div>

      <h3
        className={`mt-5 font-mono text-[11px] uppercase tracking-[0.2em] ${
          group.featured ? "text-paper/70" : "text-ink/65"
        }`}
      >
        {group.title}
      </h3>

      <ul className="mt-3 space-y-1">
        {group.items.map((item) => (
          <li
            key={item}
            className={`text-pretty font-display text-[1.5rem] leading-snug ${
              group.featured
                ? "font-light italic text-paper"
                : "text-ink"
            }`}
          >
            {item}
          </li>
        ))}
      </ul>

      {group.blurb ? (
        <p
          className={`mt-auto pt-5 text-sm leading-relaxed ${
            group.featured ? "text-paper/75" : "text-ink-soft"
          }`}
        >
          {group.blurb}
        </p>
      ) : null}
    </article>
  );
}

export function Toolkit() {
  return (
    <section id="skills" aria-labelledby="skills-title">
      <div className="mx-auto w-full max-w-6xl px-5 pb-20 sm:px-8 sm:pb-28">
        <Reveal>
          <SectionHeading
            index="02"
            label="Skills"
            id="skills-title"
            title={
              <>
                The toolkit I{" "}
                <span className="font-light italic text-forest">
                  build with.
                </span>
              </>
            }
            description="From Python scripts and SQL queries to dashboards and spreadsheets — the tools I use to turn raw information into working systems."
          />
        </Reveal>

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-12">
          {skillGroups.map((group, index) => (
            <Reveal
              key={group.index}
              delay={(index % 3) * 0.06}
              className={`h-full ${group.span} ${
                group.wide ? "md:col-span-2" : ""
              }`}
            >
              <SkillCard group={group} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
