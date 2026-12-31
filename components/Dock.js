import { ArrowRight, House } from "lucide-react";

const links = [["About Me", "#about-me"], ["Ask Me", "#terminal"], ["Projects", "#projects"], ["Experience", "#experience"]];

export default function Dock() {
  return (
    <nav
      aria-label="Sections"
      className="fixed bottom-5 left-1/2 z-50 flex w-max max-w-[96vw] -translate-x-1/2 items-center rounded-xl border border-line bg-white/95 py-1.5 pr-1.5 pl-1.5 text-ink shadow-[0_10px_30px_-8px_rgb(12_47_41/0.35)] backdrop-blur-md sm:gap-2 sm:py-2 sm:pr-2 sm:pl-4"
    >
      <a href="#hero" aria-label="Home" className="rounded-xl p-2 transition-colors hover:bg-primary/10"><House className="h-5 w-5" /></a>
      {links.map(([label, href]) => (
        <a key={href} href={href} className="rounded-xl px-2 py-2 text-[11px] font-medium whitespace-nowrap transition-colors hover:bg-primary/10 sm:px-4 sm:text-[13px]">{label}</a>
      ))}
      <a href="#connect" aria-label="Contact" className="ml-1 flex h-9 w-9 items-center justify-center gap-2 rounded-xl bg-primary text-white transition-colors hover:bg-deep sm:h-auto sm:w-auto sm:px-6 sm:py-2.5">
        <span className="hidden text-[13px] font-semibold whitespace-nowrap sm:inline">Contact</span>
        <ArrowRight className="h-4 w-4" />
      </a>
    </nav>
  );
}
