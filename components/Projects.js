"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ArrowUpRight, Play, Trophy, X } from "lucide-react";
import { projects } from "@/content/site";
import { GitHubIcon } from "./Icons";

const button = "inline-flex items-center gap-2 rounded-lg px-4 py-2.5 text-sm font-semibold transition-colors";
const solid = `${button} bg-fill text-white hover:bg-fill-hover`;
const outline = `${button} border border-primary/40 text-primary hover:border-primary hover:bg-primary/10`;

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
  return <video ref={video} src={src} poster={poster} muted loop playsInline preload="none" className="aspect-video w-full rounded-lg object-cover ring-1 ring-black/10" aria-hidden="true" tabIndex={-1} />;
}

function Stack({ items }) {
  return <ul className="flex flex-wrap gap-2" aria-label="Built with">{items.map((item) => <li key={item} className="rounded-md bg-primary/10 px-2.5 py-1 text-xs font-medium text-primary">{item}</li>)}</ul>;
}

function Highlights({ items }) {
  return <ul className="list-disc space-y-1.5 pl-5 text-[15px] leading-relaxed text-soft marker:text-copper">{items.map((item) => <li key={item}>{item}</li>)}</ul>;
}

function Featured({ project, onOpen }) {
  const { name, tagline, text, award, highlights, stack, video, image, repo } = project;
  return (
    <article className="grid overflow-hidden rounded-xl border border-line bg-card lg:grid-cols-[1.15fr_1fr]">
      <div className="flex items-center bg-sand p-4 sm:p-8"><LoopingVideo src={video} poster={image} /></div>
      <div className="flex flex-col gap-5 p-6 sm:p-8">
        <div>
          <p className="mb-3 flex items-center gap-2 text-sm font-semibold text-copper"><Trophy className="h-4 w-4 shrink-0" aria-hidden="true" />{award}</p>
          <h3 className="font-display text-3xl font-bold">{name}</h3>
          <p className="text-soft">{tagline}</p>
        </div>
        <p className="font-medium">{text}</p>
        <Highlights items={highlights} />
        <Stack items={stack} />
        <div className="mt-auto flex flex-wrap gap-3 pt-1">
          <button type="button" className={solid} onClick={() => onOpen(project)}><Play className="h-4 w-4" />Watch demo and read more</button>
          <a className={outline} href={repo}><GitHubIcon className="h-4 w-4" />GitHub</a>
        </div>
      </div>
    </article>
  );
}

function Card({ project }) {
  const { name, tagline, text, highlights, stack, image, stats, repo } = project;
  return (
    <article className="flex flex-col overflow-hidden rounded-xl border border-line bg-card">
      {stats ? (
        <dl className="grid h-56 grid-cols-3 content-center bg-[#0c2f29] px-4 text-center text-white">
          {stats.map(([value, label]) => (
            <div key={label} className="flex flex-col-reverse border-white/20 px-2 not-first:border-l"><dt className="mt-1 text-sm text-white/80">{label}</dt><dd className="font-display text-3xl font-bold sm:text-4xl">{value}</dd></div>
          ))}
        </dl>
      ) : (
        <Image src={image} alt={`${name} home page`} width={1440} height={900} sizes="(max-width: 768px) 100vw, 600px" className="h-56 w-full border-b border-line object-cover object-top" />
      )}
      <div className="flex flex-1 flex-col gap-4 p-6">
        <div><h3 className="font-display text-2xl font-bold">{name}</h3><p className="text-sm text-soft">{tagline}</p></div>
        <p className="font-medium">{text}</p>
        <Highlights items={highlights} />
        <Stack items={stack} />
        <a className="mt-auto inline-flex w-fit items-center gap-1.5 pt-2 text-sm font-semibold text-primary underline-offset-4 hover:underline" href={repo} aria-label={`View ${name} on GitHub`}><GitHubIcon className="h-4 w-4" />View on GitHub<ArrowUpRight className="h-4 w-4" /></a>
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
  const { name, tagline, video, image, details, repo } = project;
  return (
    <dialog ref={dialog} aria-labelledby="details-title" onClose={onClose} onClick={(event) => { if (event.target === dialog.current) dialog.current.close(); }} className="max-h-[90dvh] w-[min(920px,94vw)] overflow-y-auto overscroll-contain rounded-3xl bg-card text-ink shadow-2xl">
      <div className="p-5 sm:p-10">
        <div className="mb-5 flex items-start justify-between gap-4">
          <div>
            <h3 id="details-title" className="font-display text-3xl font-bold text-primary sm:text-4xl">{name}</h3>
            <p className="mt-1 text-soft">{tagline}</p>
          </div>
          <button type="button" autoFocus aria-label="Close" className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary/10 hover:bg-primary/20" onClick={() => dialog.current.close()}><X className="h-5 w-5" /></button>
        </div>
        <video src={video} poster={image} controls autoPlay muted playsInline className="aspect-video w-full rounded-2xl bg-primary/10 ring-1 ring-black/10" aria-label={`${name} product demo, no sound`} />
        <p className="mt-6 text-lg leading-relaxed font-medium">{details.recognition}</p>
        <div className="mt-8 grid gap-x-10 gap-y-8 sm:grid-cols-2">
          {details.sections.map(({ title, items }) => (
            <section key={title}>
              <h4 className="mb-2 font-bold text-primary">{title}</h4>
              <ul className="list-disc space-y-2 pl-5 text-[15px] leading-relaxed text-soft">{items.map((item) => <li key={item}>{item}</li>)}</ul>
            </section>
          ))}
        </div>
        <a className={`${outline} mt-8`} href={repo}><GitHubIcon className="h-4 w-4" />View on GitHub</a>
      </div>
    </dialog>
  );
}

export default function Projects() {
  const [open, setOpen] = useState(null);
  const [featured, ...rest] = projects;
  return (
    <>
      <Featured project={featured} onOpen={setOpen} />
      <div className="mt-6 grid gap-6 md:grid-cols-2">{rest.map((project) => <Card key={project.name} project={project} />)}</div>
      {open && <Details project={open} onClose={() => setOpen(null)} />}
    </>
  );
}
