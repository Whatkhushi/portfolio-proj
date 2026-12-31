"use client";

import { useEffect, useState } from "react";
import { profile } from "@/content/site";
import { GitHubIcon, LinkedInIcon } from "./Icons";

const link = "flex h-9 w-9 items-center justify-center rounded-full transition-colors hover:bg-black/5";

export default function Header() {
  const [now, setNow] = useState(null);

  useEffect(() => {
    const tick = () => setNow(new Date());
    tick();
    const timer = setInterval(tick, 1000);
    return () => clearInterval(timer);
  }, []);

  const [time, period] = now
    ? now.toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit" }).split(" ")
    : ["", ""];

  return (
    <header className="relative z-20 flex h-16 items-center justify-between px-4 sm:px-8">
      <p className="flex items-center gap-2 font-display font-bold tracking-tight text-[#8a6500]">
        <span className="wave text-xl" aria-hidden="true">👋</span>Hello!
      </p>
      <div className="flex items-center gap-3 sm:gap-5">
        <nav className="flex gap-2 sm:gap-3" aria-label="Social links">
          <a className={link} href={profile.github} aria-label="GitHub"><GitHubIcon className="h-5 w-5" /></a>
          <a className={link} href={profile.linkedin} aria-label="LinkedIn"><LinkedInIcon className="h-5 w-5" /></a>
        </nav>
        <span className="h-4 w-px bg-zinc-600" aria-hidden="true" />
        <p className="flex min-w-27 items-center gap-1.5 text-zinc-800 tabular-nums">
          <span className="font-mono text-lg font-bold tracking-tight md:text-xl">{time}</span>
          <span className="flex flex-col text-[10px] leading-tight font-bold">
            <span className="font-mono lowercase">{period}</span>
            <span className="whitespace-nowrap">{now?.toLocaleDateString("en-US", { month: "long", day: "numeric" })}</span>
          </span>
        </p>
      </div>
    </header>
  );
}
