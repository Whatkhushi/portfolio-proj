import Link from "next/link";
import { ArrowRight, BrainCircuit, Code, Lightbulb, Server, Sparkles } from "lucide-react";
import Hero from "@/components/Hero";
import LoopingVideo from "@/components/LoopingVideo";
import Stats from "@/components/Stats";
import Title from "@/components/Title";
import { about, highlights, impact, intro, projects } from "@/content/site";

const chips = [
  [Server, "bg-primary/10 text-primary"],
  [Code, "bg-secondary/10 text-secondary"],
  [Sparkles, "bg-tertiary/10 text-tertiary"],
  [BrainCircuit, "bg-primary/10 text-primary"],
  [Lightbulb, "bg-primary/10 text-primary"],
];

const stats = [[String(about.cgpa), "CGPA, B.Tech Computer Science"], [about.hackathons.count, "hackathons"], impact[0], impact[1]];

export default function Home() {
  const [featured] = projects;
  return (
    <>
      <Hero />
      <section className="mx-auto mt-10 mb-20 max-w-5xl px-4 text-center">
        <p className="font-display text-[1.75rem] leading-tight font-bold text-balance sm:text-[2rem]"><span className="wave" aria-hidden="true">👋</span> {intro.greeting}</p>
        <p className="mt-6 text-soft">{intro.line}</p>
        <ul className="mt-8 flex flex-wrap justify-center gap-3">
          {intro.chips.map((chip, i) => {
            const [Icon, tone] = chips[i];
            return <li key={chip} className={`flex items-center gap-2 rounded-full px-4 py-2 font-mono text-xs ${tone}`}><Icon className="h-4 w-4" />{chip}</li>;
          })}
        </ul>
      </section>

      <section className="mx-auto max-w-6xl px-4 md:px-8">
        <Title>Highlights</Title>
        <div className="grid gap-5 md:grid-cols-6">
          {highlights.map(({ label, value, title, text, href, link, tone, wide }) => (
            <Link key={title} href={href} className={`tile group flex flex-col p-6 ${wide ? `bg-linear-to-br text-white sm:p-8 md:col-span-3 ${tone}` : "bg-card ring-1 ring-line md:col-span-2"}`}>
              <p className={`text-sm font-semibold ${wide ? "text-white/80" : "text-soft"}`}>{label}</p>
              <p className={`mt-2 font-display leading-tight font-extrabold tracking-tight ${wide ? "text-5xl" : "text-3xl text-primary"}`}>{value}</p>
              <h3 className="mt-3 text-lg leading-snug font-bold">{title}</h3>
              <p className={`mt-1 mb-6 leading-relaxed ${wide ? "text-white/90" : "text-soft"}`}>{text}</p>
              <p className={`mt-auto flex items-center gap-1.5 text-sm font-bold ${wide ? "" : "text-primary"}`}>{link}<ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" /></p>
            </Link>
          ))}
        </div>
        <div className="mt-5"><Stats items={stats} /></div>
      </section>

      <section className="mx-auto mt-20 max-w-6xl px-4 md:px-8">
        <Title>Featured Project</Title>
        <div className="grid overflow-hidden rounded-3xl border border-line bg-card shadow-sm lg:grid-cols-[1.6fr_1fr]">
          <div className="flex items-center p-5 sm:p-8" style={{ background: featured.cover }}><LoopingVideo src={featured.video} poster={featured.image} label={`${featured.name} product demo`} className="aspect-video w-full rounded-xl bg-white shadow-xl ring-1 ring-black/10" /></div>
          <div className="flex flex-col justify-center gap-4 p-6 sm:p-9">
            <p className="text-sm font-bold text-secondary">{featured.award}</p>
            <h3 className="font-display text-4xl font-extrabold tracking-tight">{featured.name}</h3>
            <p className="leading-relaxed text-soft">{featured.text}</p>
            <ul className="flex flex-wrap gap-2" aria-label="Built with">{featured.stack.map((item) => <li key={item} className="rounded-full bg-primary/8 px-3 py-1 font-mono text-xs text-primary">{item}</li>)}</ul>
            <Link href="/projects" className="mt-2 inline-flex w-fit items-center gap-2 rounded-xl bg-[#4f46e5] px-5 py-2.5 text-sm font-bold text-white transition hover:-translate-y-0.5 hover:bg-[#4338ca]">See all projects<ArrowRight className="h-4 w-4" /></Link>
          </div>
        </div>
      </section>
    </>
  );
}
