import { ArrowUp, Asterisk } from "@/components/icons";
import { profile } from "@/lib/resume";

export function SiteFooter() {
  return (
    <footer className="on-dark bg-ink text-paper/75">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-5 px-5 py-8 sm:flex-row sm:items-center sm:justify-between sm:gap-6 sm:px-8">
        <p className="text-sm">© 2026 {profile.fullName}</p>
        <p className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.2em] text-paper/75">
          <Asterisk className="h-3 w-3 text-amber" />
          Software Developer · Data &amp; Analytics
        </p>
        <a
          href="#top"
          className="group inline-flex w-fit items-center gap-2 rounded-full font-mono text-[10px] uppercase tracking-[0.2em] text-paper/85 transition-colors hover:text-amber"
        >
          Back to top
          <ArrowUp className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5" />
        </a>
      </div>
    </footer>
  );
}
