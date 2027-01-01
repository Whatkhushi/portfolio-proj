import Image from "next/image";
import { Trophy } from "lucide-react";
import { GitHubIcon } from "@/components/Icons";
import LoopingVideo from "@/components/LoopingVideo";
import Page from "@/components/Page";
import { research } from "@/content/site";

export const metadata = { title: "Research", description: `${research.name}: ${research.summary}` };

const heading = "mb-5 font-display text-2xl font-bold sm:text-3xl";

export default function Research() {
  const { name, title, award, summary, note, repo, stack, results, problem, steps, demos, findings, screens, certificate, event } = research;
  return (
    <Page title="Research" intro="Keeping AI agents safe from the tools they trust." next={["Achievements", "/achievements"]}>
      <div className="mx-auto max-w-6xl space-y-16 px-4 md:px-8">
        <section className="overflow-hidden rounded-3xl bg-linear-to-br from-indigo-950 via-violet-900 to-fuchsia-800 p-6 text-white shadow-xl sm:p-10">
          <p className="flex w-fit items-center gap-2 rounded-full bg-amber-300 px-4 py-1.5 text-sm font-bold text-amber-950"><Trophy className="h-4 w-4 shrink-0" aria-hidden="true" />{award}</p>
          <h2 className="mt-5 font-display text-4xl leading-tight font-extrabold tracking-tight sm:text-5xl">{name}</h2>
          <p className="mt-2 max-w-3xl text-white/80">{title}</p>
          <p className="mt-5 max-w-3xl text-lg leading-relaxed font-medium">{summary}</p>
          <dl className="mt-8 grid gap-3 md:grid-cols-3">
            {results.map(([value, label]) => (
              <div key={label} className="flex flex-col-reverse justify-end rounded-2xl bg-white/10 p-5 ring-1 ring-white/20"><dt className="mt-1 text-sm leading-snug text-white/85">{label}</dt><dd className="font-display text-3xl font-extrabold">{value}</dd></div>
            ))}
          </dl>
          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
            <a href={repo} className="inline-flex items-center gap-2 rounded-xl bg-white px-5 py-2.5 text-sm font-bold text-indigo-950 transition-transform hover:-translate-y-0.5"><GitHubIcon className="h-4 w-4" />View on GitHub</a>
            <p className="text-sm text-white/80">{note}</p>
          </div>
        </section>

        <section>
          <h2 className={heading}>See it run</h2>
          <div className="space-y-10">
            {demos.map(({ video, poster, title, text }) => (
              <figure key={video} className="grid items-center gap-x-8 gap-y-4 lg:grid-cols-[2.2fr_1fr]">
                <LoopingVideo src={video} poster={poster} label={title} className="aspect-[1280/828] w-full rounded-2xl bg-slate-950 shadow-lg ring-1 ring-black/10" />
                <figcaption><b className="text-xl">{title}</b><span className="mt-2 block leading-relaxed text-soft">{text}</span></figcaption>
              </figure>
            ))}
          </div>
        </section>

        <section>
          <h2 className={heading}>The problem</h2>
          <div className="grid gap-4 leading-relaxed text-soft md:grid-cols-2 md:gap-10">{problem.map((text) => <p key={text}>{text}</p>)}</div>
        </section>

        <section>
          <h2 className={heading}>How it works</h2>
          <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map(([step, text], i) => (
              <li key={step} className="rounded-2xl border border-line bg-card p-5">
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-primary/10 font-bold text-primary" aria-hidden="true">{i + 1}</span>
                <h3 className="mt-4 text-lg font-bold">{step}</h3>
                <p className="mt-1 text-[15px] leading-relaxed text-soft">{text}</p>
              </li>
            ))}
          </ol>
        </section>

        <div className="grid gap-10 md:grid-cols-2">
          {findings.map(({ title, items }) => (
            <section key={title}>
              <h2 className={heading}>{title}</h2>
              <ul className="list-disc space-y-3 pl-5 leading-relaxed text-soft marker:text-primary">{items.map((item) => <li key={item}>{item}</li>)}</ul>
            </section>
          ))}
        </div>

        <div className="space-y-10">
          {screens.map(({ image, alt, title, text }) => (
            <figure key={image} className="grid items-center gap-x-8 gap-y-4 lg:grid-cols-[2.2fr_1fr]">
              <Image src={image} alt={alt} width={1600} height={1034} sizes="(max-width: 1024px) 92vw, 740px" className="w-full rounded-2xl shadow-lg ring-1 ring-black/10" />
              <figcaption><b className="text-xl">{title}</b><span className="mt-2 block leading-relaxed text-soft">{text}</span></figcaption>
            </figure>
          ))}
        </div>

        <section className="grid items-center gap-8 rounded-3xl border border-line bg-card p-6 sm:p-10 lg:grid-cols-[1fr_1.7fr]">
          <div>
            <h2 className="font-display text-3xl font-bold text-primary">{award}</h2>
            <p className="mt-4 leading-relaxed text-soft">{event}</p>
            <ul className="mt-6 flex flex-wrap gap-2" aria-label="Built with">{stack.map((item) => <li key={item} className="rounded-full bg-primary/8 px-3 py-1 font-mono text-xs text-primary">{item}</li>)}</ul>
          </div>
          <Image src={certificate.image} alt={certificate.alt} width={1400} height={960} sizes="(max-width: 1024px) 88vw, 620px" className="w-full rounded-xl shadow-lg ring-1 ring-black/10" />
        </section>
      </div>
    </Page>
  );
}
