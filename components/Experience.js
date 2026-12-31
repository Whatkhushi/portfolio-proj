import { experience } from "@/content/site";

function Role({ role, org, note, dates, results, points, stack }) {
  return (
    <li className="relative grid gap-x-8 gap-y-1 border-l border-line pb-9 pl-6 last:pb-0 md:grid-cols-[10rem_1fr] md:border-l-0 md:pl-0">
      <span className="absolute top-1.5 -left-[6.5px] h-3 w-3 rounded-full border-2 border-paper bg-copper md:hidden" aria-hidden="true" />
      <p className="text-sm font-medium text-copper md:pt-0.5">{dates}</p>
      <div className={results ? "rounded-xl border border-line bg-card p-5 max-md:mt-2 sm:p-7 md:-mt-6" : ""}>
        <h4 className={`leading-snug font-bold ${results ? "text-xl" : "text-lg"}`}>{role}</h4>
        <p className="font-medium text-primary">{org}</p>
        {note && <p className="text-sm text-soft">{note}</p>}
        {results && (
          <dl className="mt-5 flex flex-wrap gap-x-10 gap-y-3 border-y border-line py-4">
            {results.map(([value, label]) => (
              <div key={label} className="flex items-baseline gap-2.5"><dt className="font-display text-3xl font-bold text-primary">{value}</dt><dd className="text-sm text-soft">{label}</dd></div>
            ))}
          </dl>
        )}
        {points && (points.length === 1
          ? <p className="mt-1.5 text-[15px] leading-relaxed text-soft">{points[0]}</p>
          : <ul className="mt-4 list-disc space-y-2 pl-5 text-[15px] leading-relaxed text-soft marker:text-copper">{points.map((point) => <li key={point}>{point}</li>)}</ul>)}
        {stack && <ul className="mt-5 flex flex-wrap gap-2">{stack.map((item) => <li key={item} className="rounded-md bg-primary/10 px-2.5 py-1 text-xs font-medium text-primary">{item}</li>)}</ul>}
      </div>
    </li>
  );
}

export default function Experience() {
  return (
    <div className="space-y-16">
      {experience.map(({ group, items }) => (
        <div key={group}>
          <h3 className="mb-10 border-b border-line pb-3 font-display text-2xl font-bold">{group}</h3>
          <ol>{items.map((item) => <Role key={item.role + item.org} {...item} />)}</ol>
        </div>
      ))}
    </div>
  );
}
