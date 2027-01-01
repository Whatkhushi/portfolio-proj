import Page from "@/components/Page";
import Projects from "@/components/Projects";

export const metadata = { title: "Projects", description: "Full-stack products and machine learning projects, including ClosetTwin and RentShield." };

export default function ProjectsPage() {
  return (
    <Page title="Projects" intro="Full-stack products and machine learning, from idea to working software." next={["Research", "/research"]}>
      <div className="mx-auto max-w-6xl px-4 md:px-8"><Projects /></div>
    </Page>
  );
}
