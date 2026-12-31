"use client";

import { useEffect, useRef, useState } from "react";
import { Briefcase, ChevronLeft, ChevronRight, RotateCw } from "lucide-react";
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

function Featured({ item }) {
  const { role, org, orgNote, dates, background, results, points, stack } = item;
  return (
    <article className="relative mx-auto mt-8 w-[min(92vw,1000px)] overflow-hidden rounded-3xl text-white shadow-[0_30px_60px_-20px_rgb(49_46_129/0.65)] ring-2 ring-primary/50 ring-offset-4 ring-offset-paper">
      <Waves colors={background} id="featured" />
      <div className="absolute inset-0 bg-[#0f0f2e]/60" />
      <div className="relative grid gap-8 p-6 sm:p-10 md:grid-cols-[1fr_1.35fr] md:gap-12">
        <div className="flex flex-col">
          <p className="flex items-center gap-2 text-sm font-semibold text-indigo-200"><Briefcase className="h-4 w-4" aria-hidden="true" />{dates}</p>
          <h3 className="mt-4 font-display text-5xl font-extrabold tracking-tight sm:text-6xl">{org}</h3>
          <p className="mt-2 text-xl leading-snug font-bold">{role.join(" ")}</p>
          <p className="mt-1 text-sm text-white/80">{orgNote}</p>
          <dl className="mt-7 grid grid-cols-2 gap-3 md:mt-auto">
            {results.map(([value, label]) => (
              <div key={label} className="flex flex-col-reverse justify-end rounded-2xl bg-white/10 p-4 ring-1 ring-white/20"><dt className="text-sm text-white/85">{label}</dt><dd className="font-display text-4xl font-extrabold">{value}</dd></div>
            ))}
          </dl>
        </div>
        <div>
          <ul className="list-disc space-y-3 pl-5 leading-relaxed text-white/95 marker:text-indigo-300">{points.map((point) => <li key={point}>{point}</li>)}</ul>
          <ul className="mt-6 flex flex-wrap gap-2" aria-label="Built with">{stack.map((name) => <li key={name} className="rounded-full bg-white/10 px-3 py-1 text-xs font-semibold ring-1 ring-white/20">{name}</li>)}</ul>
        </div>
      </div>
    </article>
  );
}

function Card({ item, index, active, onSelect }) {
  const [flipped, setFlipped] = useState(false);
  const { role, org, orgNote, mark, dates, color, background, points } = item;
  useEffect(() => { if (!active) setFlipped(false); }, [active]);
  const face = "face rounded-3xl shadow-[0_20px_45px_-15px_rgb(0_0_0/0.4)]";
  return (
    <li
      className={`relative h-[410px] w-[min(88vw,475px)] sm:h-[315px] shrink-0 snap-center perspective-[1600px] transition duration-500 ease-out ${active ? "" : "scale-[0.88] cursor-pointer opacity-50"}`}
      onClick={active ? undefined : onSelect}
    >
      <div className={`flip ${flipped ? "is-flipped" : ""}`} inert={!active}>
        <div className={`${face} text-white`} inert={flipped}>
          <Waves colors={background} id={`card-${index}`} />
          <div className="absolute inset-0 bg-linear-to-t from-black/70 via-black/25 to-transparent" />
          <div className="relative flex h-full flex-col p-5 sm:p-6">
            <div className="flex items-start justify-between">
              <Briefcase className="h-8 w-8 text-white/90" aria-hidden="true" />
              {points && <span className="mt-1 flex items-center gap-1.5 text-xs text-white/85"><RotateCw className="h-3 w-3" />Tap for details</span>}
              <span className="flex h-12 w-12 items-center justify-center rounded-full bg-black/40 text-[11px] font-bold ring-2 ring-white/40" aria-hidden="true">{mark}</span>
            </div>
            <h3 className="flex flex-1 flex-col items-center justify-center text-center text-xl leading-tight font-extrabold tracking-wider uppercase drop-shadow-md sm:text-[1.7rem]">
              {role.map((line) => <span key={line}>{line} </span>)}
            </h3>
            <div className="flex items-end justify-between gap-3">
              <p className="font-semibold"><span className="block text-[10px] font-normal tracking-widest text-white/75 uppercase">Organisation</span>{org}</p>
              <p className="text-right font-mono text-xs whitespace-nowrap sm:text-sm"><span className="block font-sans text-[10px] tracking-widest text-white/75 uppercase">Tenure</span>{dates}</p>
            </div>
          </div>
          {points && <button type="button" className="absolute inset-0 rounded-3xl outline-offset-[-5px]" aria-label={`Show details for ${role.join(" ")}, ${org}`} onClick={() => setFlipped(true)} />}
        </div>
        {points && <div className={`${face} face-back flex flex-col bg-white text-slate-900`} inert={!flipped}>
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
        </div>}
      </div>
    </li>
  );
}

const [featured, ...others] = experience;

export default function Experience() {
  const track = useRef(null);
  const [active, setActive] = useState(0);

  // The card nearest the middle of the row is the active one.
  const onScroll = () => {
    const { children, scrollLeft, clientWidth } = track.current;
    const middle = scrollLeft + clientWidth / 2;
    const distances = [...children].map((card) => Math.abs(card.offsetLeft + card.offsetWidth / 2 - middle));
    setActive(distances.indexOf(Math.min(...distances)));
  };

  const goTo = (index) => {
    const card = track.current.children[index];
    track.current.scrollTo({ left: card.offsetLeft + card.offsetWidth / 2 - track.current.clientWidth / 2 });
  };

  const arrow = "flex h-11 w-11 items-center justify-center rounded-full border border-line bg-card text-primary shadow-sm transition hover:bg-primary/10 disabled:opacity-35";
  return (
    <section id="experience" className="mb-24 scroll-mt-10 overflow-hidden">
      <Title className="mb-3">Experience</Title>
      <Featured item={featured} />
      <h3 className="mt-16 px-4 text-center font-display text-2xl font-bold">More Experience</h3>
      <p className="mt-1 px-4 text-center text-sm font-medium text-soft">Swipe or use the arrows to see more</p>
      <div className="mx-auto mt-2 max-w-[1400px] mask-[linear-gradient(to_right,transparent,black_4%,black_96%,transparent)]">
        <ul
          ref={track}
          onScroll={onScroll}
          tabIndex={0}
          aria-label="More experience, scrolls sideways"
          className="no-scrollbar relative flex snap-x snap-mandatory gap-4 overflow-x-auto overscroll-x-contain px-[calc(50%-min(44vw,237.5px))] pt-6 pb-14 motion-safe:scroll-smooth md:gap-8"
        >
          {others.map((item, index) => <Card key={item.role.join() + item.org} item={item} index={index} active={index === active} onSelect={() => goTo(index)} />)}
        </ul>
      </div>
      <div className="-mt-4 flex items-center justify-center gap-2 sm:gap-4">
        <button type="button" className={arrow} aria-label="Previous experience" disabled={active === 0} onClick={() => goTo(active - 1)}><ChevronLeft className="h-5 w-5" /></button>
        <div className="flex">
          {others.map((item, index) => (
            <button key={item.role.join() + item.org} type="button" className="p-2" aria-label={`Show ${item.role.join(" ")}, ${item.org}`} aria-current={index === active} onClick={() => goTo(index)}>
              <span className={`block h-2 rounded-full transition-all ${index === active ? "w-6 bg-primary" : "w-2 bg-soft/50"}`} />
            </button>
          ))}
        </div>
        <button type="button" className={arrow} aria-label="Next experience" disabled={active === others.length - 1} onClick={() => goTo(active + 1)}><ChevronRight className="h-5 w-5" /></button>
      </div>
    </section>
  );
}
