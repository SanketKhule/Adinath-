import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
import { Check } from "@/components/icons";
import { certifications, education } from "@/lib/resume";

export function Education() {
  return (
    <section id="education" aria-labelledby="education-title">
      <div className="mx-auto w-full max-w-6xl px-5 py-20 sm:px-8 sm:py-28">
        <Reveal>
          <SectionHeading
            index="04"
            label="Education"
            id="education-title"
            title={
              <>
                Learning that spans{" "}
                <span className="font-light italic text-forest">
                  business and technology.
                </span>
              </>
            }
            description="Formal education in marketing and economics, rounded out with certifications across analytics, business intelligence and AI-powered SEO."
          />
        </Reveal>

        <div className="grid gap-12 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-7">
            <h3 className="font-mono text-[11px] uppercase tracking-[0.2em] text-ink/65">
              Academic background
            </h3>
            <ol className="mt-5 border-t border-ink/15">
              {education.map((item, index) => (
                <li key={item.qualification} className="border-b border-ink/15">
                  <Reveal
                    delay={index * 0.05}
                    className="grid gap-2 py-6 sm:grid-cols-[92px_1fr_auto] sm:items-baseline sm:gap-6"
                  >
                    <span className="font-display text-[1.9rem] font-light italic leading-none text-forest">
                      {item.year}
                    </span>
                    <div>
                      <h4 className="text-balance font-display text-xl leading-snug text-ink sm:text-2xl">
                        {item.qualification}
                      </h4>
                      <p className="mt-1.5 text-sm leading-relaxed text-ink-soft sm:text-base">
                        {item.institution}
                      </p>
                    </div>
                    <span className="w-fit rounded-full border border-ink/15 bg-white/50 px-3 py-1 font-mono text-[11px] tracking-wide text-ink-soft">
                      {item.result}
                    </span>
                  </Reveal>
                </li>
              ))}
            </ol>
          </div>

          <div className="lg:col-span-5">
            <h3 className="font-mono text-[11px] uppercase tracking-[0.2em] text-ink/65">
              Certifications
            </h3>
            <ul className="mt-5 space-y-3">
              {certifications.map((title, index) => (
                <li key={title}>
                  <Reveal delay={index * 0.05}>
                    <div className="flex items-start gap-4 rounded-2xl border border-ink/10 bg-white/45 p-5 transition-colors duration-300 hover:border-ink/25 hover:bg-white/70">
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-forest/10 text-forest">
                        <Check className="h-4 w-4" />
                      </span>
                      <p className="min-w-0 flex-1 text-pretty font-display text-lg leading-snug text-ink sm:text-xl">
                        {title}
                      </p>
                      <span className="font-mono text-[10px] tracking-[0.18em] text-forest">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                    </div>
                  </Reveal>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
