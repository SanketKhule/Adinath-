import { CopyEmailButton } from "@/components/copy-email";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
import {
  ArrowUpRight,
  Download,
  LinkedIn,
  Mail,
  MapPin,
  Phone,
} from "@/components/icons";
import { profile } from "@/lib/resume";

const iconWrapClass =
  "hidden h-10 w-10 shrink-0 items-center justify-center rounded-full bg-paper/10 text-paper sm:flex";
const labelClass =
  "block font-mono text-[10px] uppercase tracking-[0.2em] text-paper/70";
const valueClass =
  "mt-1 block font-display text-lg leading-snug text-paper sm:text-xl";
const arrowClass =
  "h-4 w-4 shrink-0 text-paper/70 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-amber";
const rowHoverClass = "transition-colors hover:bg-paper/[0.06]";

export function Contact() {
  return (
    <section
      id="contact"
      aria-labelledby="contact-title"
      className="on-dark relative isolate overflow-hidden bg-forest text-paper"
    >
      <div
        aria-hidden="true"
        className="bg-grid-dark absolute inset-0 -z-10 [mask-image:radial-gradient(ellipse_65%_70%_at_85%_15%,black,transparent_78%)]"
      />
      <div
        aria-hidden="true"
        className="absolute -right-24 -top-20 -z-10 h-64 w-64 rounded-full border border-paper/10 sm:h-96 sm:w-96"
      />
      <div
        aria-hidden="true"
        className="absolute -bottom-28 -left-20 -z-10 h-56 w-56 rounded-full bg-ink/15 sm:h-72 sm:w-72"
      />

      <div className="mx-auto w-full max-w-6xl px-5 py-20 sm:px-8 sm:py-28">
        <Reveal>
          <SectionHeading
            tone="dark"
            index="06"
            label="Contact"
            id="contact-title"
            title={
              <>
                Let’s turn ideas into{" "}
                <span className="font-light italic text-amber">
                  working systems.
                </span>
              </>
            }
            description="I’m open to entry-level Software Developer roles where I can learn fast, contribute early and grow with a team. Email is the quickest way to reach me."
          />
        </Reveal>

        <div className="grid gap-10 lg:grid-cols-12 lg:items-start lg:gap-12">
          <Reveal className="lg:col-span-5">
            <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <a
                href={`mailto:${profile.email}`}
                className="group inline-flex h-12 items-center justify-center gap-2.5 rounded-full bg-paper px-6 text-sm font-semibold text-ink transition-colors hover:bg-amber"
              >
                <Mail className="h-4 w-4" />
                Email me
                <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </a>
              <a
                href={profile.cvUrl}
                download
                className="group inline-flex h-12 items-center justify-center gap-2.5 rounded-full border border-paper/30 px-6 text-sm font-medium text-paper transition-colors hover:border-paper/70 hover:bg-paper/10"
              >
                <Download className="h-4 w-4" />
                Download CV
              </a>
            </div>
            <p className="mt-7 max-w-md text-base leading-relaxed text-paper/80">
              Have a role, a project or a question in mind? Send over a few
              details and I’ll get back to you. I’m always happy to talk about
              software, data and dashboards.
            </p>
          </Reveal>

          <Reveal delay={0.08} className="lg:col-span-7">
            <ul className="overflow-hidden rounded-2xl border border-paper/15 bg-ink/20">
              <li className="flex flex-col items-start gap-4 p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
                <div className="flex min-w-0 items-center gap-4">
                  <span className={iconWrapClass}>
                    <Mail className="h-4 w-4" />
                  </span>
                  <div className="min-w-0">
                    <p className={labelClass}>Email</p>
                    <a
                      href={`mailto:${profile.email}`}
                      className={`${valueClass} break-words underline-offset-4 transition-colors hover:text-amber hover:underline`}
                    >
                      {profile.email}
                    </a>
                  </div>
                </div>
                <CopyEmailButton email={profile.email} />
              </li>

              <li className="border-t border-paper/12">
                <a
                  href={profile.phoneHref}
                  className={`group flex items-center justify-between gap-4 p-5 sm:p-6 ${rowHoverClass}`}
                >
                  <span className="flex min-w-0 items-center gap-4">
                    <span className={iconWrapClass}>
                      <Phone className="h-4 w-4" />
                    </span>
                    <span className="min-w-0">
                      <span className={labelClass}>Phone</span>
                      <span className={valueClass}>{profile.phoneDisplay}</span>
                    </span>
                  </span>
                  <ArrowUpRight className={arrowClass} />
                </a>
              </li>

              <li className="border-t border-paper/12">
                <a
                  href={profile.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`group flex items-center justify-between gap-4 p-5 sm:p-6 ${rowHoverClass}`}
                >
                  <span className="flex min-w-0 items-center gap-4">
                    <span className={iconWrapClass}>
                      <LinkedIn className="h-4 w-4" />
                    </span>
                    <span className="min-w-0">
                      <span className={labelClass}>LinkedIn</span>
                      <span className={`${valueClass} truncate`}>
                        {profile.linkedinDisplay}
                      </span>
                    </span>
                  </span>
                  <ArrowUpRight className={arrowClass} />
                </a>
              </li>

              <li className="border-t border-paper/12">
                <div className="flex items-center gap-4 p-5 sm:p-6">
                  <span className={iconWrapClass}>
                    <MapPin className="h-4 w-4" />
                  </span>
                  <div className="min-w-0">
                    <p className={labelClass}>Location</p>
                    <p className={`${valueClass} text-pretty`}>
                      {profile.location}
                    </p>
                  </div>
                </div>
              </li>
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
