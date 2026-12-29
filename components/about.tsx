import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
import { pillars } from "@/lib/resume";

export function About() {
  return (
    <section id="about" aria-labelledby="about-title">
      <div className="mx-auto w-full max-w-6xl px-5 py-20 sm:px-8 sm:py-28">
        <Reveal>
          <SectionHeading
            index="01"
            label="About"
            id="about-title"
            title={
              <>
                A marketer’s lens,{" "}
                <span className="font-light italic text-forest">
                  a builder’s toolkit.
                </span>
              </>
            }
          />
        </Reveal>

        <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
          <Reveal className="lg:col-span-5">
            <p className="text-balance font-display text-[1.65rem] leading-[1.25] text-ink sm:text-[2rem]">
              I bridge how a business thinks with how software actually gets
              built.
            </p>
            <p className="mt-5 max-w-md text-base leading-relaxed text-ink-soft">
              An MBA in Marketing, a B.A. in Economics and a growing set of
              hands-on technical skills — that mix is what I bring to a
              development team.
            </p>
          </Reveal>

          <div className="space-y-5 text-base leading-relaxed text-ink-soft sm:text-lg sm:leading-8 lg:col-span-7">
            <Reveal>
              <p>
                I’m a software developer with an MBA in Marketing and hands-on
                experience building practical projects — including a{" "}
                <strong className="font-semibold text-ink">
                  hospital emergency management system
                </strong>{" "}
                and dashboard-based applications.
              </p>
            </Reveal>
            <Reveal delay={0.06}>
              <p>
                I’m a quick learner with strong problem-solving skills, looking
                for an entry-level software developer role where I can apply my
                technical and business knowledge and grow with the team.
              </p>
            </Reveal>
            <Reveal delay={0.12}>
              <p className="pt-1 font-display text-xl italic text-forest">
                — Adinath Shyam Nannavare
              </p>
            </Reveal>
          </div>
        </div>

        <div className="mt-14 grid gap-8 sm:mt-16 md:grid-cols-3 md:gap-10">
          {pillars.map((pillar, index) => (
            <Reveal
              key={pillar.index}
              delay={index * 0.06}
              className="border-t border-ink/15 pt-5"
            >
              <article>
                <span className="font-mono text-[10px] tracking-[0.2em] text-forest">
                  {pillar.index}
                </span>
                <h3 className="mt-3 font-display text-2xl text-ink">
                  {pillar.title}
                </h3>
                <p className="mt-3 text-[15px] leading-7 text-ink-soft">
                  {pillar.text}
                </p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
