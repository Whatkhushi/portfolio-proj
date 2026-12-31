import { BrainCircuit, Briefcase, Code, GraduationCap, Lightbulb, Mail, Server, Sparkles, Users } from "lucide-react";
import ContactForm from "@/components/ContactForm";
import Dock from "@/components/Dock";
import Experience from "@/components/Experience";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import { GitHubIcon, LinkedInIcon } from "@/components/Icons";
import Projects from "@/components/Projects";
import Terminal from "@/components/Terminal";
import Title from "@/components/Title";
import { about, achievements, connect, intro, profile, skills } from "@/content/site";

const chips = [
  [Server, "bg-primary/10 text-primary"],
  [Code, "bg-secondary/10 text-secondary"],
  [Sparkles, "bg-tertiary/10 text-tertiary"],
  [BrainCircuit, "bg-primary/10 text-primary"],
  [Lightbulb, "bg-primary/10 text-primary"],
];

const platforms = [
  { name: "GitHub", handle: profile.githubHandle, href: profile.github, Icon: GitHubIcon, tone: "from-indigo-950 to-indigo-800" },
  { name: "LinkedIn", handle: profile.name, href: profile.linkedin, Icon: LinkedInIcon, tone: "from-blue-600 to-blue-800" },
  { name: "Email", handle: profile.email, href: `mailto:${profile.email}`, Icon: Mail, tone: "from-fuchsia-700 to-pink-700" },
];

export default function Home() {
  return (
    <>
      <div className="bg-grid pointer-events-none fixed inset-0" aria-hidden="true" />
      <Header />
      <main className="relative">
        <Hero />

        <section className="mx-auto mt-10 mb-24 max-w-5xl px-4 text-center">
          <p className="font-display text-[1.75rem] leading-tight font-bold text-balance sm:text-[2rem]"><span className="wave" aria-hidden="true">👋</span> {intro.greeting}</p>
          <p className="mt-6 text-soft">{intro.line}</p>
          <ul className="mt-8 flex flex-wrap justify-center gap-3">
            {intro.chips.map((chip, i) => {
              const [Icon, tone] = chips[i];
              return <li key={chip} className={`flex items-center gap-2 rounded-full px-4 py-2 font-mono text-xs ${tone}`}><Icon className="h-4 w-4" />{chip}</li>;
            })}
          </ul>
        </section>

        <section id="about-me" className="mx-auto mb-24 max-w-5xl scroll-mt-10 px-4 md:px-8">
          <Title>About Me</Title>
          <div className="grid auto-rows-[minmax(130px,auto)] grid-cols-2 gap-4 lg:grid-cols-4">
            <div className="tile col-span-2 row-span-2 flex min-h-69 flex-col justify-between bg-linear-to-br from-indigo-600 via-violet-600 to-fuchsia-600 p-6 text-white">
              <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-white/15 font-bold ring-1 ring-white/20" aria-hidden="true">{profile.name[0]}</span>
              <div>
                <h3 className="text-xl font-bold tracking-tight">{profile.name}</h3>
                <p className="mt-0.5 text-sm font-medium">{profile.role}</p>
                <p className="mt-2 max-w-md text-sm leading-relaxed text-indigo-50">{profile.summary}</p>
                <ul className="mt-3 flex flex-wrap gap-1.5">{profile.tags.map((tag) => <li key={tag} className="rounded-full bg-white/15 px-2.5 py-1 text-[11px] font-medium ring-1 ring-white/20">{tag}</li>)}</ul>
              </div>
            </div>
            <div className="tile flex flex-col justify-between gap-3 bg-card p-4 ring-1 ring-line">
              <span className="absolute -top-6 -right-6 h-20 w-20 rounded-full bg-emerald-50" aria-hidden="true" />
              <p className="relative flex w-fit items-center gap-1.5 rounded-full bg-emerald-50 px-2 py-1 text-[10px] font-semibold tracking-wider text-emerald-800 uppercase"><span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />{about.status}</p>
              <div><p className="text-sm font-semibold">{about.location}</p><p className="mt-0.5 text-xs leading-snug text-soft">{about.locationNote}</p></div>
            </div>
            <div className="tile flex flex-col justify-between gap-3 bg-indigo-950 p-4 text-white">
              <p className="text-[10px] font-medium tracking-wider text-slate-300 uppercase">Hackathons</p>
              <div><p className="text-2xl font-bold">{about.hackathons.count}</p><p className="mt-0.5 text-xs leading-snug text-slate-300">{about.hackathons.names}</p></div>
            </div>
            <a href="#experience" className="tile col-span-2 flex items-center gap-4 bg-linear-to-br from-indigo-950 to-indigo-800 p-5 text-white">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/10"><Briefcase className="h-5 w-5" /></span>
              <span><span className="block text-sm font-semibold">{about.internship.title}</span><span className="mt-1 block text-xs leading-relaxed text-slate-300">{about.internship.text}</span></span>
            </a>
            <div className="tile col-span-2 flex items-center justify-between gap-3 bg-card p-5 ring-1 ring-line">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-700"><GraduationCap className="h-5 w-5" /></span>
              <div className="flex-1"><p className="text-sm font-semibold">{about.degree.title}</p><p className="text-xs text-soft">{about.degree.school}</p></div>
              <p className="shrink-0 rounded-full bg-slate-100 px-2.5 py-1 text-[11px] font-semibold text-slate-800">{about.degree.from} – {about.degree.to}</p>
            </div>
            <div className="tile flex flex-col justify-between bg-amber-50 p-4 text-amber-950 ring-1 ring-amber-100">
              <p className="text-[10px] font-medium tracking-wider uppercase">CGPA</p>
              <div>
                <p className="text-2xl font-bold">{about.cgpa}<span className="text-sm font-medium"> / 10</span></p>
                <div className="mt-2 h-1 rounded-full bg-amber-200" aria-hidden="true"><div className="h-full rounded-full bg-amber-500" style={{ width: `${about.cgpa * 10}%` }} /></div>
              </div>
            </div>
            <div className="tile flex flex-col justify-between bg-linear-to-br from-sky-700 to-blue-700 p-4 text-white">
              <Users className="h-5 w-5" aria-hidden="true" />
              <div><p className="text-2xl font-bold">{about.mentoring.count}</p><p className="text-xs leading-snug">{about.mentoring.text}</p></div>
            </div>
          </div>
        </section>

        <section id="terminal" className="mx-auto mb-24 max-w-4xl scroll-mt-10 px-4">
          <Title>Ask Me Anything</Title>
          <Terminal />
        </section>

        <section id="projects" className="mb-16 scroll-mt-10 px-4 md:px-8">
          <Title>Projects</Title>
          <Projects />
        </section>

        <Experience />

        <section id="achievements" className="mx-auto my-24 max-w-5xl px-4 md:px-8">
          <Title>Achievements</Title>
          <div className="space-y-14">
            {achievements.map(({ group, items }) => (
              <div key={group}>
                <h3 className="mb-5 font-display text-2xl font-bold">{group}</h3>
                <ul className={`grid gap-4 ${items.length === 3 ? "md:grid-cols-3" : "md:grid-cols-2"}`}>
                  {items.map(({ result, from, name, text }) => (
                    <li key={name} className="flex flex-col rounded-xl border border-line bg-card p-6">
                      <p className="font-display text-3xl font-bold text-primary">{result}</p>
                      <p className="text-sm text-soft">{from}</p>
                      <h4 className="mt-6 font-bold">{name}</h4>
                      <p className="mt-1 text-[15px] leading-relaxed text-soft">{text}</p>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <section id="skills" className="mx-auto mb-24 max-w-5xl px-4 md:px-8">
          <Title>Skills</Title>
          <div className="grid gap-4 sm:grid-cols-2">
            {skills.map(([group, items]) => (
              <div key={group} className="tile bg-card p-5 ring-1 ring-line">
                <h3 className="font-semibold">{group}</h3>
                <ul className="mt-3 flex flex-wrap gap-2">{items.map((item) => <li key={item} className="rounded-full bg-primary/8 px-3 py-1 font-mono text-xs text-primary">{item}</li>)}</ul>
              </div>
            ))}
          </div>
        </section>

        <section id="connect" className="mx-auto mb-24 max-w-5xl scroll-mt-10 px-4 md:px-8">
          <Title>Connect With Me</Title>
          <p className="mx-auto mb-12 max-w-2xl text-center text-lg">{connect}</p>
          <div className="grid gap-6 md:grid-cols-3">
            {platforms.map(({ name, handle, href, Icon, tone }) => (
              <a key={name} href={href} className={`tile flex flex-col items-center gap-4 bg-linear-to-br p-6 text-center text-white ${tone}`}>
                <span className="flex h-16 w-16 items-center justify-center rounded-2xl bg-white/10"><Icon className="h-8 w-8" /></span>
                <span><span className="block text-xl font-bold">{name}</span><span className="mt-1 block text-sm font-medium text-white/90 wrap-anywhere">{handle}</span></span>
                <span className="mt-3 text-xs font-semibold tracking-wider text-white/85 uppercase">Connect</span>
              </a>
            ))}
          </div>
          <div className="relative mt-8 overflow-hidden rounded-3xl border border-white/10 bg-[#1c1b3a] p-8 shadow-2xl md:p-12">
            <div className="pointer-events-none absolute top-0 right-0 h-64 w-64 rounded-full bg-violet-500/10 blur-3xl" aria-hidden="true" />
            <div className="relative flex flex-col items-center gap-12 lg:flex-row">
              <div className="flex-1 text-center lg:text-left">
                <h3 className="text-3xl font-bold tracking-tight text-white md:text-4xl">Have an idea?</h3>
                <p className="mx-auto mt-3 max-w-md text-lg text-white/75 lg:mx-0">Let&apos;s build something together. Fill out the form and I&apos;ll get back to you as soon as possible.</p>
              </div>
              <ContactForm />
            </div>
          </div>
        </section>
      </main>
      <footer className="relative border-t border-line px-4 pt-16 pb-32 text-center">
        <p className="bg-linear-to-r from-indigo-500 via-violet-500 to-pink-500 bg-clip-text pb-2 font-display text-2xl font-bold text-transparent sm:text-5xl">Thanks for visiting my portfolio!</p>
        <p className="mt-4 text-sm font-medium">Designed and built by {profile.name}</p>
      </footer>
      <Dock />
    </>
  );
}
