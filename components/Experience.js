"use client";

import { useEffect, useRef, useState } from "react";
import { ChevronDown, RotateCw } from "lucide-react";
import { experience } from "@/content/site";
import Title from "./Title";

function Waves({ colors, id }) {
  const [base, mid, light] = colors;
  return (
    <svg className="absolute inset-0 h-full w-full" viewBox="0 0 475 300" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <defs>
        <linearGradient id={`${id}-a`} x2="1"><stop stopColor={mid} /><stop offset="1" stopColor={base} /></linearGradient>
        <linearGradient id={`${id}-b`} x2="1"><stop stopColor={base} /><stop offset=".6" stopColor={mid} /><stop offset="1" stopColor={light} stopOpacity=".7" /></linearGradient>
      </defs>
      <rect width="475" height="300" fill={base} />
      <path d="M0 95C120 20 210 190 330 120S440 40 475 60V0H0Z" fill={`url(#${id}-a)`} opacity=".5" />
      <path d="M0 230C110 130 200 290 320 200S430 150 475 170V300H0Z" fill={`url(#${id}-b)`} opacity=".75" />
      <path d="M0 230C110 130 200 290 320 200S430 150 475 170" fill="none" stroke={light} strokeOpacity=".7" />
      <path d="M0 95C120 20 210 190 330 120S440 40 475 60" fill="none" stroke={light} strokeOpacity=".45" />
    </svg>
  );
}

function Card({ item, index, active }) {
  const [flipped, setFlipped] = useState(false);
  const { role, org, orgNote, mark, dates, color, background, points } = item;
  useEffect(() => { if (!active) setFlipped(false); }, [active]);
  const face = "face rounded-3xl shadow-[0_20px_45px_-15px_rgb(0_0_0/0.4)]";
  return (
    <li
      className={`relative h-[410px] w-[min(88vw,475px)] sm:h-[315px] shrink-0 perspective-[1600px] transition duration-500 ease-out ${active ? "" : "scale-[0.84] opacity-35 blur-[1px]"}`}
      inert={!active}
    >
      <div className={`flip ${flipped ? "is-flipped" : ""}`}>
        <div className={`${face} text-white`} inert={flipped}>
          <Waves colors={background} id={`card-${index}`} />
          <div className="absolute inset-0 bg-linear-to-t from-black/70 via-black/25 to-transparent" />
          <div className="relative flex h-full flex-col p-5 sm:p-6">
            <div className="flex items-start justify-between">
              <svg viewBox="0 0 52 38" className="h-9 w-12" aria-hidden="true"><rect width="52" height="38" rx="6" fill="#d9a441" /><path d="M0 13h16M0 25h16M36 13h16M36 25h16M16 6h20v26H16z" stroke="#7a5312" strokeWidth="1.5" fill="none" /></svg>
              <span className="mt-1 flex items-center gap-1.5 text-xs text-white/85"><RotateCw className="h-3 w-3" />Tap for details</span>
              <span className="flex h-12 w-12 items-center justify-center rounded-full bg-black/40 text-xs font-bold ring-2 ring-white/40" aria-hidden="true">{mark}</span>
            </div>
            <h3 className="flex flex-1 flex-col items-center justify-center text-center text-xl leading-tight font-extrabold tracking-wider uppercase drop-shadow-md sm:text-[1.7rem]">
              {role.map((line) => <span key={line}>{line} </span>)}
            </h3>
            <div className="flex items-end justify-between gap-3">
              <p className="font-semibold"><span className="block text-[10px] font-normal tracking-widest text-white/75 uppercase">Organisation</span>{org}</p>
              <p className="text-right font-mono text-xs whitespace-nowrap sm:text-sm"><span className="block font-sans text-[10px] tracking-widest text-white/75 uppercase">Tenure</span>{dates}</p>
            </div>
          </div>
          <button type="button" className="absolute inset-0 rounded-3xl outline-offset-[-5px]" aria-label={`Show details for ${role.join(" ")}, ${org}`} onClick={() => setFlipped(true)} />
        </div>
        <div className={`${face} face-back flex flex-col bg-white`} inert={!flipped}>
          <div className="h-2 shrink-0" style={{ background: color }} />
          <div className="flex min-h-0 flex-1 flex-col p-4 sm:p-5">
            <div className="flex items-start justify-between gap-3">
              <div>
                <h4 className="leading-tight font-extrabold" style={{ color }}>{role.join(" ")}</h4>
                <p className="mt-0.5 text-xs text-slate-600"><b className="text-slate-900">{org}</b>, {orgNote}</p>
              </div>
              <span className="shrink-0 rounded-lg border px-2 py-1 text-[11px] font-bold whitespace-nowrap" style={{ color }}>{dates}</span>
            </div>
            <ul className={`mt-3 min-h-0 flex-1 list-disc space-y-1.5 overflow-y-auto pl-4 font-medium text-slate-700 ${points.length > 1 ? "text-xs leading-normal" : "text-base leading-relaxed"}`} tabIndex={0} aria-label="Highlights">
              {points.map((point) => <li key={point}>{point}</li>)}
            </ul>
            <button type="button" className="mx-auto mt-1 flex items-center gap-1.5 px-3 py-1 text-[11px] font-bold" style={{ color }} onClick={() => setFlipped(false)}><RotateCw className="h-3 w-3" />Tap to flip back</button>
          </div>
        </div>
      </div>
    </li>
  );
}

export default function Experience() {
  const section = useRef(null);
  const track = useRef(null);
  const [active, setActive] = useState(0);
  const [offset, setOffset] = useState(null);

  // The section is one screen tall per card; scroll position picks the centred card.
  useEffect(() => {
    const onScroll = () => {
      const { top, height } = section.current.getBoundingClientRect();
      const progress = Math.min(1, Math.max(0, -top / (height - window.innerHeight)));
      setActive(Math.min(experience.length - 1, Math.floor(progress * experience.length)));
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => { window.removeEventListener("scroll", onScroll); window.removeEventListener("resize", onScroll); };
  }, []);

  useEffect(() => {
    const centre = () => {
      const card = track.current.children[active];
      setOffset(track.current.parentElement.clientWidth / 2 - card.offsetLeft - card.offsetWidth / 2);
    };
    centre();
    window.addEventListener("resize", centre);
    return () => window.removeEventListener("resize", centre);
  }, [active]);

  const goTo = (index) => {
    const top = section.current.getBoundingClientRect().top + window.scrollY;
    const range = section.current.offsetHeight - window.innerHeight;
    window.scrollTo({ top: top + (range * (index + 0.5)) / experience.length });
  };

  return (
    <section id="experience" ref={section} className="relative" style={{ height: `${experience.length * 70 + 60}vh` }}>
      <div className="sticky top-0 flex h-svh flex-col items-center justify-center overflow-hidden pb-16">
        <Title className="mb-3">Experience</Title>
        <p className="flex flex-col items-center text-sm font-medium text-slate-600">Keep scrolling to explore more<ChevronDown className="h-4 w-4" /></p>
        <div className="relative mt-4 h-[450px] sm:h-[355px] w-full max-w-[1400px] mask-[linear-gradient(to_right,transparent,black_5%,black_95%,transparent)]">
          <ul ref={track} className="absolute top-0 left-0 flex h-full w-max items-center gap-6 transition-transform duration-500 ease-out md:gap-10 xl:gap-45" style={{ transform: `translateX(${offset ?? 0}px)`, visibility: offset === null ? "hidden" : "visible" }}>
            {experience.map((item, index) => <Card key={item.role.join()} item={item} index={index} active={index === active} />)}
          </ul>
        </div>
        <div className="flex">
          {experience.map((item, index) => (
            <button key={item.role.join()} type="button" className="p-2" aria-label={`Show ${item.role.join(" ")}`} aria-current={index === active} onClick={() => goTo(index)}>
              <span className={`block h-2 rounded-full transition-all ${index === active ? "w-6 bg-slate-900" : "w-2 bg-slate-400"}`} />
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
