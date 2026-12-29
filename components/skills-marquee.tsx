import { Asterisk } from "@/components/icons";
import { tickerKeywords } from "@/lib/resume";

function TickerGroup({ clone = false }: { clone?: boolean }) {
  return (
    <ul
      className="flex shrink-0 items-center"
      data-marquee-clone={clone ? "" : undefined}
      aria-hidden={clone || undefined}
    >
      {tickerKeywords.map((keyword) => (
        <li key={keyword} className="flex items-center">
          <span className="whitespace-nowrap px-5 font-display text-2xl font-light italic tracking-tight text-paper sm:px-7 sm:text-3xl">
            {keyword}
          </span>
          <Asterisk className="h-3.5 w-3.5 shrink-0 text-amber" />
        </li>
      ))}
    </ul>
  );
}

export function SkillsMarquee() {
  return (
    <section
      aria-label="Key skills"
      className="marquee relative overflow-hidden border-y border-ink/10 bg-ink py-5 sm:py-6"
    >
      <div className="marquee-track flex w-max">
        <TickerGroup />
        <TickerGroup clone />
      </div>
    </section>
  );
}
