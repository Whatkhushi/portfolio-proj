"use client";

import { useEffect, useState } from "react";
import { profile } from "@/content/site";
import { GitHubIcon, GmailIcon, LinkedInIcon } from "./Icons";
import ThemeToggle from "./ThemeToggle";

const link = "flex h-9 w-9 items-center justify-center rounded-full transition-colors hover:bg-primary/15";
const gmail = `https://mail.google.com/mail/?view=cm&fs=1&to=${profile.email}`;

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
    <header className="relative z-20 flex h-16 items-center justify-between border-b border-primary/15 bg-primary/10 px-4 sm:px-8">
      <p className="flex min-w-26 items-center gap-1.5 text-ink tabular-nums">
        <span className="font-mono text-lg font-bold tracking-tight md:text-xl">{time}</span>
        <span className="flex flex-col text-[10px] leading-tight font-bold">
          <span className="font-mono lowercase">{period}</span>
          <span className="whitespace-nowrap">{now?.toLocaleDateString("en-US", { month: "long", day: "numeric" })}</span>
        </span>
      </p>
      <nav className="flex gap-1 sm:gap-2" aria-label="Links and theme">
        <a className={link} href={profile.github} aria-label="GitHub" title="GitHub"><GitHubIcon className="h-5 w-5" /></a>
        <a className={link} href={profile.linkedin} aria-label="LinkedIn" title="LinkedIn"><LinkedInIcon className="h-5 w-5" /></a>
        <a className={link} href={gmail} aria-label="Email me on Gmail" title="Gmail"><GmailIcon className="h-5 w-5" /></a>
        <ThemeToggle className={link} />
      </nav>
    </header>
  );
}
