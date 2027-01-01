"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight, Briefcase, FlaskConical, House, Layers, Trophy, User } from "lucide-react";

const tabs = [
  ["Home", "/", House],
  ["About", "/about", User],
  ["Experience", "/experience", Briefcase],
  ["Projects", "/projects", Layers],
  ["Research", "/research", FlaskConical],
  ["Achievements", "/achievements", Trophy, "Awards"],
];

// A bar of icon tabs on phones and a pill of text tabs on larger screens.
export default function Dock() {
  const path = usePathname();
  return (
    <nav
      aria-label="Pages"
      className="fixed inset-x-2 bottom-2 z-50 flex items-center rounded-2xl border border-white/10 bg-[#2b2b52]/95 p-1 text-white shadow-2xl backdrop-blur-md lg:inset-x-auto lg:bottom-5 lg:left-1/2 lg:-translate-x-1/2 lg:gap-1 lg:rounded-full lg:p-2"
    >
      {tabs.map(([label, href, Icon, short]) => (
        <Link
          key={href} href={href} aria-label={label} aria-current={path === href ? "page" : undefined}
          className={`flex flex-1 flex-col items-center gap-1 rounded-xl py-1.5 text-[10px] font-medium whitespace-nowrap transition-colors lg:flex-none lg:rounded-full lg:px-4 lg:py-2.5 lg:text-[13px] ${path === href ? "bg-white/20 font-bold" : "hover:bg-black/25"}`}
        >
          <Icon className="h-5 w-5 lg:hidden" aria-hidden="true" />
          {short ? <><span className="lg:hidden">{short}</span><span className="hidden lg:inline">{label}</span></> : label}
        </Link>
      ))}
      <a href="#connect" className="ml-1 hidden items-center gap-2 rounded-full bg-[#4f46e5] px-6 py-2.5 text-[13px] font-bold whitespace-nowrap shadow-lg transition-colors hover:bg-[#4338ca] lg:flex">
        Let&apos;s Connect!<ArrowRight className="h-4 w-4" />
      </a>
    </nav>
  );
}
