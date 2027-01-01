import Link from "next/link";
import { Briefcase, GraduationCap, Users } from "lucide-react";
import Page from "@/components/Page";
import Terminal from "@/components/Terminal";
import Title from "@/components/Title";
import { about, intro, profile, skills } from "@/content/site";

export const metadata = { title: "About", description: profile.summary };

export default function About() {
  return (
    <Page title="About Me" intro={intro.line} next={["Experience", "/experience"]}>
      <section className="mx-auto max-w-5xl px-4 md:px-8">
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
          <Link href="/experience" className="tile col-span-2 flex items-center gap-4 bg-linear-to-br from-indigo-950 to-indigo-800 p-5 text-white">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/10"><Briefcase className="h-5 w-5" /></span>
            <span><span className="block text-sm font-semibold">{about.internship.title}</span><span className="mt-1 block text-xs leading-relaxed text-slate-300">{about.internship.text}</span></span>
          </Link>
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
      <section className="mx-auto mt-16 max-w-5xl px-4 md:px-8">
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
      <section className="mx-auto mt-16 max-w-4xl px-4">
        <Title>Ask Me Anything</Title>
        <Terminal />
      </section>
    </Page>
  );
}
