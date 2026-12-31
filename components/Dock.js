import { ArrowRight, House } from "lucide-react";

const links = [["About", "#about-me"], ["Experience", "#experience"], ["Projects", "#projects"], ["Achievements", "#achievements"], ["Skills", "#skills"]];

export default function Dock() {
  return (
    <nav
      aria-label="Sections"
      className="fixed bottom-5 left-1/2 z-50 flex w-max max-w-[97vw] -translate-x-1/2 items-center rounded-xl border border-line bg-card/95 p-1.5 text-ink shadow-[0_10px_30px_-8px_rgb(0_0_0/0.4)] backdrop-blur-md sm:gap-1 sm:p-2"
    >
      <a href="#hero" aria-label="Home" className="hidden rounded-lg p-2 transition-colors hover:bg-primary/10 sm:block"><House className="h-5 w-5" /></a>
      {links.map(([label, href]) => (
        <a key={href} href={href} className="rounded-lg px-1.5 py-2.5 text-[11px] font-medium whitespace-nowrap transition-colors hover:bg-primary/10 min-[400px]:px-2 sm:px-3.5 sm:text-[13px]">{label}</a>
      ))}
      <a href="#connect" aria-label="Contact" className="ml-1 flex h-9 w-9 items-center justify-center gap-2 rounded-lg bg-fill text-white transition-colors hover:bg-fill-hover sm:w-auto sm:px-5">
        <span className="hidden text-[13px] font-semibold whitespace-nowrap sm:inline">Contact</span>
        <ArrowRight className="h-4 w-4" />
      </a>
    </nav>
  );
}
