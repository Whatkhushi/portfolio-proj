import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Page from "@/components/Page";
import { achievements } from "@/content/site";

export const metadata = { title: "Achievements", description: "Research, hackathon and scholarship results." };

const columns = { 1: "", 2: "md:grid-cols-2", 3: "md:grid-cols-3", 4: "md:grid-cols-2" };

export default function Achievements() {
  return (
    <Page title="Achievements" intro="Results from research, national hackathons and selective programmes." next={["Contact", "/contact"]}>
      <div className="mx-auto max-w-6xl space-y-12 px-4 md:px-8">
        {achievements.map(({ group, items }) => (
          <section key={group}>
            <h2 className="mb-5 font-display text-2xl font-bold">{group}</h2>
            <ul className={`grid gap-4 ${columns[items.length]}`}>
              {items.map(({ result, from, name, text, image, href }) => (
                <li key={name + result} className={`rounded-xl border border-line bg-card p-6 ${image ? "grid items-center gap-8 sm:p-8 lg:grid-cols-[1fr_1.9fr]" : ""}`}>
                  <div>
                    <p className={`font-display font-bold text-primary ${image ? "text-5xl" : "text-3xl"}`}>{result}</p>
                    <p className="mt-1 text-sm text-soft">{from}</p>
                    <h3 className="mt-6 font-bold">{name}</h3>
                    <p className="mt-1 text-[15px] leading-relaxed text-soft">{text}</p>
                    {href && <Link href={href} className="mt-5 inline-flex items-center gap-1.5 text-sm font-bold text-primary underline-offset-4 hover:underline">Read about the research<ArrowRight className="h-4 w-4" /></Link>}
                  </div>
                  {image && <Image src={image.image} alt={image.alt} width={1400} height={960} sizes="(max-width: 1024px) 88vw, 680px" className="w-full rounded-lg shadow-lg ring-1 ring-black/10" />}
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </Page>
  );
}
