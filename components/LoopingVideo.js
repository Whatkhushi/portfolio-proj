"use client";

import { useEffect, useRef } from "react";

// Plays without sound while it is on screen, with controls to pause or go full screen.
export default function LoopingVideo({ src, poster, label, className }) {
  const video = useRef(null);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) video.current?.play().catch(() => {});
      else video.current?.pause();
    }, { threshold: 0.4 });
    observer.observe(video.current);
    return () => observer.disconnect();
  }, []);
  return <video ref={video} src={src} poster={poster} controls muted loop playsInline preload="none" className={className} aria-label={`${label}, no sound`} />;
}
