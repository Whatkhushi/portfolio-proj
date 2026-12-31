import { Mail, MapPin } from "lucide-react";
import { about, profile } from "@/content/site";
import { GitHubIcon, LinkedInIcon } from "./Icons";
import ThemeToggle from "./ThemeToggle";

const link = "flex h-10 w-10 items-center justify-center rounded-full text-ink transition-colors hover:bg-primary/10";

export default function Header() {
  return (
    <header className="relative z-20 mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-8">
      <p className="flex items-center gap-1.5 text-sm font-medium text-soft"><MapPin className="h-4 w-4 text-copper" aria-hidden="true" />{about.location}</p>
      <nav className="flex gap-1" aria-label="Links and theme">
        <a className={link} href={profile.github} aria-label="GitHub"><GitHubIcon className="h-5 w-5" /></a>
        <a className={link} href={profile.linkedin} aria-label="LinkedIn"><LinkedInIcon className="h-5 w-5" /></a>
        <a className={link} href={`mailto:${profile.email}`} aria-label="Email"><Mail className="h-5 w-5" /></a>
        <ThemeToggle className={link} />
      </nav>
    </header>
  );
}
