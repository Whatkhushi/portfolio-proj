"use client";

import { useEffect, useRef, useState } from "react";
import { profile } from "@/content/site";

const reduced = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const glows = [
  "left-[5%] top-[10%] h-140 w-140 bg-[radial-gradient(circle,rgb(99_102_241/0.33),transparent_70%)]",
  "right-[5%] top-[55%] h-105 w-105 bg-[radial-gradient(circle,rgb(168_85_247/0.33),transparent_70%)]",
  "right-[20%] top-[5%] h-80 w-80 bg-[radial-gradient(circle,rgb(6_182_212/0.27),transparent_70%)]",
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
    tilt.current.style.transform = `rotateX(${-y * 14}deg) rotateY(${x * 14}deg)`;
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
      <div ref={tilt} className="relative text-center font-display text-[clamp(4rem,12vw,8rem)] leading-none font-bold transition-transform duration-300 ease-out">
        <h1 className="hero-name uppercase"><span>{profile.name}</span></h1>
        <p className="mt-3 h-[1.5em] leading-[1.4] text-ink/30" aria-hidden="true">
          <span key={index} className="hero-script inline-block">{profile.scripts[index]}</span>
        </p>
        <p className="mt-2 font-sans text-lg font-medium text-ink sm:text-xl">{profile.role}</p>
      </div>
    </section>
  );
}
