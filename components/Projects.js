"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { CirclePlus, CircleMinus, Play, RotateCw, X } from "lucide-react";
import { projects } from "@/content/site";
import { GitHubIcon } from "./Icons";

const button = "inline-flex items-center gap-1.5 rounded-xl border-2 px-4 py-2 text-sm font-bold transition-transform hover:-translate-y-0.5";

function LoopingVideo({ src, poster }) {
  const video = useRef(null);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    // Only play while on screen.
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) video.current?.play().catch(() => {});
      else video.current?.pause();
    });
    observer.observe(video.current);
    return () => observer.disconnect();
  }, []);
  return <video ref={video} src={src} poster={poster} muted loop playsInline preload="none" className="aspect-video w-full object-cover" aria-hidden="true" tabIndex={-1} />;
}

function Cover({ project }) {
  const { name, tagline, cover, dark, video, image, stats, color } = project;
  return (
    <div className="absolute inset-0 px-6 pt-6 text-center transition-transform duration-500 group-hover:scale-[1.03]" style={{ background: cover }} aria-hidden="true">
      <p className="font-display text-[1.7rem] leading-tight font-extrabold tracking-tight" style={{ color: dark ? "#fff" : color }}>{name}</p>
      <p className={`mt-1 text-xs font-medium ${dark ? "text-white/80" : "text-slate-700"}`}>{tagline}</p>
      {stats ? (
        <div className="mt-8 grid grid-cols-3 gap-2.5">
          {stats.map(([value, label]) => (
            <div key={label} className="rounded-xl bg-white/12 px-1 py-5 text-white ring-1 ring-white/20">
              <p className="text-2xl font-bold tracking-tight">{value}</p><p className="mt-1 text-[11px] text-white/80">{label}</p>
            </div>
          ))}
        </div>
      ) : (
        <div className="mt-4 overflow-hidden rounded-xl bg-white shadow-xl ring-1 ring-black/10">
          {video ? <LoopingVideo src={video} poster={image} /> : <Image src={image} alt="" width={1440} height={900} sizes="420px" />}
        </div>
      )}
    </div>
  );
}

function Card({ project, onOpen }) {
  const [flipped, setFlipped] = useState(false);
  const { name, text, stack, color, repo, details } = project;
  return (
    <article className="group h-[380px] perspective-[1200px]">
      <div className={`flip ${flipped ? "is-flipped" : ""}`}>
        <div className="face rounded-[1.25rem] border border-white/55 bg-slate-900 shadow-[0_4px_24px_rgb(0_0_0/0.12)]" inert={flipped}>
          <Cover project={project} />
          <div className="absolute inset-0 bg-linear-to-t from-black/95 via-black/70 via-22% to-transparent to-40%" />
          <div className="absolute inset-x-0 bottom-0 p-3.5">
            <h3 className="mb-1.5 leading-tight font-bold tracking-tight text-white">{name}</h3>
            <ul className="flex flex-wrap gap-1.5">
              {stack.map((item) => <li key={item} className="rounded-full border border-white/20 bg-white/10 px-2 py-0.5 text-[10px] font-semibold tracking-wide text-white/90 uppercase">{item}</li>)}
            </ul>
          </div>
          <button type="button" className="absolute inset-0 rounded-[1.25rem] outline-offset-[-4px]" aria-label={`Show details for ${name}`} onClick={() => setFlipped(true)} />
          <span className="pointer-events-none absolute top-3 right-3 flex items-center gap-1 rounded-full bg-black/60 px-2 py-1 text-[11px] font-semibold text-white opacity-0 transition-opacity group-hover:opacity-100"><RotateCw className="h-3 w-3" />Details</span>
        </div>
        <div className="face face-back flex flex-col rounded-[1.25rem] border bg-white shadow-[0_4px_24px_rgb(0_0_0/0.1)]" style={{ borderColor: `${color}33` }} inert={!flipped}>
          <div className="h-1.5 shrink-0" style={{ background: color }} />
          <div className="flex flex-1 flex-col p-5" style={{ background: `${color}0d` }}>
            <h3 className="pr-10 text-xl leading-snug font-extrabold tracking-tight" style={{ color }}>{name}</h3>
            <p className="mt-2 flex-1 text-sm leading-relaxed font-medium text-slate-700">{text}</p>
            <ul className="mt-3 flex flex-wrap gap-1.5">
              {stack.map((item) => <li key={item} className="rounded-md border px-2 py-0.5 text-[10px] font-bold tracking-wide uppercase" style={{ color, borderColor: `${color}33`, background: "#fff" }}>{item}</li>)}
            </ul>
            <div className="mt-4 flex gap-2.5">
              {details && <button type="button" className={`${button} text-white`} style={{ background: color, borderColor: color }} onClick={() => onOpen(project)}><Play className="h-4 w-4" />Demo and details</button>}
              <a className={`${button} bg-white`} style={{ color, borderColor: `${color}40` }} href={repo}><GitHubIcon className="h-4 w-4" />GitHub</a>
            </div>
          </div>
          <button type="button" className="absolute top-4 right-4 flex h-8 w-8 items-center justify-center rounded-full" style={{ color, background: `${color}18` }} aria-label={`Close details for ${name}`} onClick={() => setFlipped(false)}><X className="h-4 w-4" /></button>
        </div>
      </div>
    </article>
  );
}

function Details({ project, onClose }) {
  const dialog = useRef(null);
  useEffect(() => {
    dialog.current.showModal();
    document.documentElement.style.overflow = "hidden";
    return () => { document.documentElement.style.overflow = ""; };
  }, []);
  const { name, tagline, video, image, details, color, repo } = project;
  return (
    <dialog ref={dialog} aria-labelledby="details-title" onClose={onClose} onClick={(event) => { if (event.target === dialog.current) dialog.current.close(); }} className="max-h-[90dvh] w-[min(920px,94vw)] overflow-y-auto overscroll-contain rounded-3xl bg-white text-slate-900 shadow-2xl">
      <div className="p-5 sm:p-10">
        <div className="mb-5 flex items-start justify-between gap-4">
          <div>
            <h3 id="details-title" className="font-display text-3xl font-extrabold tracking-tight sm:text-4xl" style={{ color }}>{name}</h3>
            <p className="mt-1 text-slate-600">{tagline}</p>
          </div>
          <button type="button" autoFocus aria-label="Close" className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-slate-100 hover:bg-slate-200" onClick={() => dialog.current.close()}><X className="h-5 w-5" /></button>
        </div>
        <video src={video} poster={image} controls autoPlay muted playsInline className="aspect-video w-full rounded-2xl bg-slate-100 ring-1 ring-black/10" aria-label={`${name} product demo, no sound`} />
        <p className="mt-6 text-lg leading-relaxed font-medium">{details.recognition}</p>
        <div className="mt-8 grid gap-x-10 gap-y-8 sm:grid-cols-2">
          {details.sections.map(({ title, items }) => (
            <section key={title}>
              <h4 className="mb-2 font-bold" style={{ color }}>{title}</h4>
              <ul className="list-disc space-y-2 pl-5 text-[15px] leading-relaxed text-slate-700">{items.map((item) => <li key={item}>{item}</li>)}</ul>
            </section>
          ))}
        </div>
        <a className={`${button} mt-8`} style={{ color, borderColor: `${color}40` }} href={repo}><GitHubIcon className="h-4 w-4" />View on GitHub</a>
      </div>
    </dialog>
  );
}

export default function Projects() {
  const [all, setAll] = useState(false);
  const [open, setOpen] = useState(null);
  return (
    <>
      <div className="mx-auto grid max-w-7xl gap-7 md:grid-cols-2 lg:grid-cols-3">
        {(all ? projects : projects.slice(0, 3)).map((project) => <Card key={project.name} project={project} onOpen={setOpen} />)}
      </div>
      <div className="mt-14 text-center">
        <button type="button" aria-expanded={all} onClick={() => setAll(!all)} className="inline-flex items-center gap-2 rounded-full bg-[#4f46e5] px-8 py-3 text-sm font-bold text-white shadow-lg transition-transform hover:-translate-y-0.5">
          {all ? <CircleMinus className="h-4.5 w-4.5" /> : <CirclePlus className="h-4.5 w-4.5" />}{all ? "Show Fewer Projects" : "Load More Projects"}
        </button>
      </div>
      {open && <Details project={open} onClose={() => setOpen(null)} />}
    </>
  );
}
