import Experience from "@/components/Experience";
import Stats from "@/components/Stats";
import Page from "@/components/Page";
import { impact } from "@/content/site";

export const metadata = { title: "Experience", description: "Software engineering internship at BNY, plus mentoring, outreach and community work." };

export default function ExperiencePage() {
  return (
    <Page title="Experience" intro="Engineering at BNY, along with mentoring, research and community work." next={["Projects", "/projects"]}>
      <Experience />
      <section className="mx-auto mt-14 max-w-5xl px-4 md:px-8">
        <h2 className="mb-6 text-center font-display text-2xl font-bold">Community Impact</h2>
        <Stats items={impact} />
      </section>
    </Page>
  );
}
