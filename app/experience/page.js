import Experience from "@/components/Experience";
import Page from "@/components/Page";

export const metadata = { title: "Experience", description: "Software engineering internship at BNY, plus mentoring, outreach and community work." };

export default function ExperiencePage() {
  return <Page title="Experience" intro="Engineering at BNY, along with mentoring, research and community work." next={["Projects", "/projects"]}><Experience /></Page>;
}
