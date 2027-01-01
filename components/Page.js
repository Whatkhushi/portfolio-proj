import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Title from "./Title";

// Shared frame for every page except home: heading, one-line intro, content and a link onwards.
export default function Page({ title, intro, next, children }) {
  return (
    <div className="pt-10 sm:pt-12">
      <Title as="h1" className="mb-4">{title}</Title>
      <p className="mx-auto mb-10 max-w-2xl px-4 text-center text-lg text-balance text-soft">{intro}</p>
      {children}
      {next && <p className="mt-14 px-4 text-center">
        <Link href={next[1]} className="inline-flex items-center gap-2 rounded-full border-2 border-primary/30 px-7 py-3 font-bold text-primary transition hover:-translate-y-0.5 hover:border-primary">Next: {next[0]}<ArrowRight className="h-4 w-4" /></Link>
      </p>}
    </div>
  );
}
