import Image from "next/image";
import { Trophy } from "lucide-react";
import { projects } from "@/content/site";
import { GitHubIcon } from "./Icons";
import LoopingVideo from "./LoopingVideo";

function Cover({ project }) {
  const { name, cover, video, image, stats } = project;
  return (
    <div className="flex items-center justify-center p-5 sm:p-8" style={{ background: cover }}>
      {stats ? (
        <dl className="grid w-full grid-cols-3 gap-3 py-8">
          {stats.map(([value, label]) => (
            <div key={label} className="flex flex-col-reverse justify-center rounded-xl bg-white/12 px-1 py-7 text-center text-white ring-1 ring-white/20"><dt className="mt-1 text-xs text-white/85 sm:text-sm">{label}</dt><dd className="text-2xl font-bold tracking-tight sm:text-4xl">{value}</dd></div>
          ))}
        </dl>
      ) : video ? (
        <LoopingVideo src={video} poster={image} label={`${name} product demo`} className="aspect-video w-full rounded-xl bg-white shadow-xl ring-1 ring-black/10" />
      ) : (
        <Image src={image} alt={`${name} home page`} width={1440} height={900} sizes="(max-width: 1024px) 90vw, 560px" className="rounded-xl shadow-xl ring-1 ring-black/10" />
      )}
    </div>
  );
}

// Everything is open on the page. The first project is the large one, with its full story.
function Project({ project, featured, flip }) {
  const { name, tagline, award, text, points, stack, repo, details } = project;
  return (
    <article className="overflow-hidden rounded-3xl border border-line bg-card shadow-sm">
      <div className={`grid ${featured ? "lg:grid-cols-[1.45fr_1fr]" : "lg:grid-cols-2"}`}>
        <div className={`grid ${flip ? "lg:order-last" : ""}`}><Cover project={project} /></div>
        <div className="flex flex-col justify-center gap-4 p-6 sm:p-9">
          {award && <p className="flex items-center gap-2 text-sm font-bold text-secondary"><Trophy className="h-4 w-4 shrink-0" aria-hidden="true" />{award}</p>}
          <div>
            <h2 className={`font-display leading-tight font-extrabold tracking-tight ${featured ? "text-4xl" : "text-3xl"}`}>{name}</h2>
            <p className="mt-1 font-medium text-primary">{tagline}</p>
          </div>
          <p className="leading-relaxed">{text}</p>
          {points && <ul className="list-disc space-y-2 pl-5 text-[15px] leading-relaxed text-soft marker:text-primary">{points.map((point) => <li key={point}>{point}</li>)}</ul>}
          <ul className="flex flex-wrap gap-2" aria-label="Built with">{stack.map((item) => <li key={item} className="rounded-full bg-primary/8 px-3 py-1 font-mono text-xs text-primary">{item}</li>)}</ul>
          <a href={repo} aria-label={`View ${name} on GitHub`} className="mt-1 inline-flex w-fit items-center gap-2 rounded-xl bg-[#4f46e5] px-5 py-2.5 text-sm font-bold text-white transition hover:-translate-y-0.5 hover:bg-[#4338ca]"><GitHubIcon className="h-4 w-4" />View on GitHub</a>
        </div>
      </div>
      {details && (
        <div className="border-t border-line p-6 sm:p-9">
          <p className="mb-7 text-lg leading-relaxed font-medium">{details.recognition}</p>
          <div className="gap-12 md:columns-2">
            {details.sections.map(({ title, items }) => (
              <section key={title} className="mb-7 break-inside-avoid">
                <h3 className="mb-2 text-lg font-bold">{title}</h3>
                <ul className="list-disc space-y-2 pl-5 text-[15px] leading-relaxed text-soft marker:text-primary">{items.map((item) => <li key={item}>{item}</li>)}</ul>
              </section>
            ))}
          </div>
        </div>
      )}
    </article>
  );
}

export default function Projects() {
  return <div className="space-y-8">{projects.map((project, i) => <Project key={project.name} project={project} featured={i === 0} flip={i % 2 === 1} />)}</div>;
}
