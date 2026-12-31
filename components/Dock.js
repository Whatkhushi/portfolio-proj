import { ArrowRight, House } from "lucide-react";

const links = [["About Me", "#about-me"], ["Ask Me", "#terminal"], ["Projects", "#projects"], ["Experience", "#experience"]];

export default function Dock() {
  return (
    <nav
      aria-label="Sections"
      className="fixed bottom-5 left-1/2 z-50 flex w-max max-w-[96vw] -translate-x-1/2 items-center rounded-full border border-white/10 bg-[#2b2b52]/90 py-1.5 pr-1.5 pl-1.5 text-white shadow-2xl backdrop-blur-md sm:gap-2 sm:py-2 sm:pr-2 sm:pl-4"
    >
      <a href="#hero" aria-label="Home" className="rounded-full p-2 transition-colors hover:bg-black/25"><House className="h-5 w-5" /></a>
      {links.map(([label, href]) => (
        <a key={href} href={href} className="rounded-full px-2 py-2 text-[11px] font-medium whitespace-nowrap transition-colors hover:bg-black/25 sm:px-4 sm:text-[13px]">{label}</a>
      ))}
      <a href="#connect" aria-label="Let's connect" className="ml-1 flex h-9 w-9 items-center justify-center gap-2 rounded-full bg-[#4f46e5] shadow-lg transition-colors hover:bg-[#4338ca] sm:h-auto sm:w-auto sm:px-6 sm:py-2.5">
        <span className="hidden text-[13px] font-bold whitespace-nowrap sm:inline">Let&apos;s Connect!</span>
        <ArrowRight className="h-4 w-4" />
      </a>
    </nav>
  );
}
