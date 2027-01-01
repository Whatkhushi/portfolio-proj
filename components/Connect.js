import { Mail } from "lucide-react";
import { connect, profile } from "@/content/site";
import { GitHubIcon, LinkedInIcon } from "./Icons";
import Title from "./Title";

const platforms = [
  { name: "GitHub", handle: profile.githubHandle, href: profile.github, Icon: GitHubIcon, tone: "from-indigo-950 to-indigo-800" },
  { name: "LinkedIn", handle: profile.name, href: profile.linkedin, Icon: LinkedInIcon, tone: "from-blue-600 to-blue-800" },
  { name: "Email", handle: profile.email, href: `mailto:${profile.email}`, Icon: Mail, tone: "from-fuchsia-700 to-pink-700" },
];

export default function Connect() {
  return (
    <section id="connect" className="mx-auto my-24 max-w-5xl scroll-mt-10 px-4 md:px-8">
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
    </section>
  );
}
