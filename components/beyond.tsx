import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
import { Asterisk } from "@/components/icons";
import { areasOfInterest, languages, personalInterests } from "@/lib/resume";

export function Beyond() {
  return (
    <section
      id="interests"
      aria-labelledby="beyond-title"
      className="border-y border-ink/10 bg-paper-deep"
    >
      <div className="mx-auto w-full max-w-6xl px-5 py-20 sm:px-8 sm:py-24">
        <Reveal>
          <SectionHeading
            index="05"
            label="Beyond the code"
            id="beyond-title"
            title={
              <>
                Curious by habit,{" "}
                <span className="font-light italic text-forest">
                  cricketer by heart.
                </span>
              </>
            }
          />
        </Reveal>

        <div className="grid gap-10 md:grid-cols-12 md:gap-8">
          <Reveal className="md:col-span-6">
            <h3 className="font-mono text-[11px] uppercase tracking-[0.2em] text-ink/65">
              Areas of interest
            </h3>
            <ul className="mt-5">
              {areasOfInterest.map((area, index) => (
                <li
                  key={area}
                  className="flex items-baseline gap-4 border-b border-ink/10 py-3.5 first:pt-0"
                >
                  <span className="font-mono text-[10px] tracking-[0.16em] text-forest">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="text-pretty font-display text-lg leading-snug text-ink sm:text-xl">
                    {area}
                  </span>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={0.08} className="md:col-span-3">
            <h3 className="font-mono text-[11px] uppercase tracking-[0.2em] text-ink/65">
              Languages
            </h3>
            <ul className="mt-5 space-y-2.5">
              {languages.map((language) => (
                <li
                  key={language}
                  className="font-display text-[1.65rem] font-light italic leading-tight text-forest sm:text-[1.85rem]"
                >
                  {language}
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={0.14} className="md:col-span-3">
            <h3 className="font-mono text-[11px] uppercase tracking-[0.2em] text-ink/65">
              Interests
            </h3>
            <ul className="mt-5 space-y-3">
              {personalInterests.map((interest) => (
                <li
                  key={interest}
                  className="flex items-start gap-2.5 text-lg leading-snug text-ink"
                >
                  <Asterisk className="mt-2 h-3 w-3 shrink-0 text-forest" />
                  {interest}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
