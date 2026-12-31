"use client";

import { useEffect, useRef, useState } from "react";
import { profile } from "@/content/site";

const reduced = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const glows = [
  "left-[2%] top-[8%] h-140 w-140 bg-[radial-gradient(circle,rgb(15_92_77/0.2),transparent_70%)]",
  "right-[2%] top-[45%] h-120 w-120 bg-[radial-gradient(circle,rgb(169_79_37/0.16),transparent_70%)]",
];

export default function Hero() {
  const [index, setIndex] = useState(0);
  const tilt = useRef(null);

  useEffect(() => {
    if (reduced()) return;
    const timer = setInterval(() => setIndex((i) => (i + 1) % profile.scripts.length), 2600);
    return () => clearInterval(timer);
  }, []);

  const move = (event) => {
    if (event.pointerType !== "mouse" || reduced()) return;
    const box = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - box.left) / box.width - 0.5;
    const y = (event.clientY - box.top) / box.height - 0.5;
    tilt.current.style.transform = `rotateX(${-y * 8}deg) rotateY(${x * 8}deg)`;
  };

  return (
    <section
      id="hero"
      className="relative -mt-16 flex h-svh min-h-130 items-center justify-center overflow-hidden perspective-[1000px]"
      onPointerMove={move}
      onPointerLeave={() => { tilt.current.style.transform = ""; }}
    >
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        {glows.map((glow) => <div key={glow} className={`absolute rounded-full blur-[72px] ${glow}`} />)}
      </div>
      <div ref={tilt} className="relative text-center font-display leading-none font-bold transition-transform duration-300 ease-out">
        <h1 className="hero-name text-[clamp(5.5rem,17vw,12rem)] text-primary">{profile.name}</h1>
        <p className="mt-2 h-[1.6em] text-[clamp(2rem,5vw,3.25rem)] leading-[1.5] text-copper" aria-hidden="true">
          <span key={index} className="hero-script inline-block">{profile.scripts[index]}</span>
        </p>
        <p className="mt-3 font-sans text-lg font-medium tracking-normal text-ink sm:text-xl">{profile.role}</p>
        <div className="mt-8 flex flex-wrap justify-center gap-3 font-sans text-base font-semibold">
          <a href="#projects" className="rounded-lg bg-fill px-6 py-3 text-white transition-colors hover:bg-fill-hover">View projects</a>
          <a href="#connect" className="rounded-lg border border-primary/40 px-6 py-3 text-primary transition-colors hover:border-primary hover:bg-card">Get in touch</a>
        </div>
      </div>
    </section>
  );
}
