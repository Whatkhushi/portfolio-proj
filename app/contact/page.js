import { ArrowUpRight } from "lucide-react";
import ContactForm from "@/components/ContactForm";
import { GitHubIcon, GmailIcon, LinkedInIcon } from "@/components/Icons";
import Page from "@/components/Page";
import { contact, gmail, profile } from "@/content/site";

export const metadata = { title: "Contact", description: contact.intro };

const platforms = [
  { name: "Gmail", handle: profile.email, href: gmail, Icon: GmailIcon, tone: "from-fuchsia-700 to-pink-700" },
  { name: "LinkedIn", handle: "Connect with me professionally", href: profile.linkedin, Icon: LinkedInIcon, tone: "from-blue-600 to-blue-800" },
  { name: "GitHub", handle: profile.githubHandle, href: profile.github, Icon: GitHubIcon, tone: "from-indigo-950 to-indigo-800" },
];

export default function Contact() {
  return (
    <Page title="Let's Connect" intro={contact.intro}>
      <div className="mx-auto grid max-w-6xl gap-6 px-4 md:px-8 lg:grid-cols-[1.5fr_1fr]">
        <ContactForm />
        <div className="grid gap-4">
          {platforms.map(({ name, handle, href, Icon, tone }) => (
            <a key={name} href={href} target="_blank" rel="noopener noreferrer" className={`tile flex items-center gap-4 bg-linear-to-br p-6 text-white ${tone}`}>
              <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-white/15"><Icon className="h-7 w-7" /></span>
              <span className="min-w-0 flex-1"><span className="block text-xl font-bold">{name}</span><span className="block text-sm text-white/90 wrap-anywhere">{handle}</span></span>
              <ArrowUpRight className="h-5 w-5 shrink-0" aria-hidden="true" />
            </a>
          ))}
        </div>
      </div>
    </Page>
  );
}
