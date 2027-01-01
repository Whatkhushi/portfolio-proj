"use client";

import { useEffect, useRef, useState } from "react";
import { about, achievements, experience, profile, projects, research, school, skills } from "@/content/site";

const bullets = (items) => items.map((item) => `- ${item}`).join("\n");

const roles = (items) => items.map((e) => [`${e.role.join(" ")}, ${e.org} (${e.dates})`, ...(e.results ?? []).map(([value, label]) => `- ${value} ${label}`), ...(e.points ?? []).map((point) => `- ${point}`)].join("\n")).join("\n");

const answers = [
  { name: "about", words: ["about", "who", "yourself", "khushi", "intro"], text: () => `${profile.name}, ${profile.role}.\n${profile.summary}\n${about.locationNote} at ${about.degree.school}, ${about.location}.` },
  { name: "experience", words: ["experience", "intern", "work", "bny", "job", "bank", "acm", "vrikshit"], text: () => roles(experience.filter((e) => /intern/i.test(e.role.join(" ")))) },
  { name: "projects", words: ["project", "built", "build", "portfolio"], text: () => `${bullets(projects.map((p) => `${p.name}: ${p.tagline}`))}\nType a project name to read more.` },
  { name: "research", words: ["research", "mcp", "security", "gateway", "showcase", "paper", "rug"], text: () => `${research.name}: ${research.summary}\n- ${research.award}\n${bullets(research.results.map(([value, label]) => `${value} ${label}`))}\n${research.repo}` },
  { name: "skills", words: ["skill", "tech", "stack", "language", "tool", "framework"], text: () => bullets(skills.map(([group, items]) => `${group}: ${items.join(", ")}`)) },
  { name: "achievements", words: ["achievement", "award", "hackathon", "win", "won", "scholar", "myntra", "amazon", "natwest", "morgan"], text: () => bullets(achievements.flatMap((g) => g.items).map((a) => `${a.result} (${a.from}): ${a.name}`)) },
  { name: "leadership", words: ["leader", "mentor", "volunteer", "gdg", "enactus", "outreach", "community"], text: () => roles(experience.filter((e) => !/intern/i.test(e.role.join(" ")))) },
  { name: "education", words: ["education", "college", "university", "cgpa", "gpa", "degree", "school", "study", "grad"], text: () => `${about.degree.title}\n${about.degree.school} (${about.degree.from} – ${about.degree.to}), CGPA ${about.cgpa}\n${school}` },
  { name: "contact", words: ["contact", "email", "mail", "reach", "hire", "linkedin", "github", "touch", "connect"], text: () => `Email: ${profile.email}\nLinkedIn: ${profile.linkedin}\nGitHub: ${profile.github}` },
];

const commands = answers.map((a) => a.name).join(", ");
const welcome = `Welcome to ${profile.name}'s portfolio terminal. Ask about projects, experience, research, skills, or how to get in touch. Type "help" for all commands.`;

function reply(input) {
  const query = input.toLowerCase();
  const words = query.match(/[a-z0-9]+/g) ?? [];
  if (words.includes("help")) return `Try: ${commands}, clear`;
  const squash = (text) => text.toLowerCase().replace(/[^a-z0-9]/g, "");
  const project = projects.find((p) => [p.name, p.alias].some((name) => name && squash(query).includes(squash(name))) || (words.includes(squash(p.name.split(" ")[1] ?? p.name))));
  if (project) return `${project.name}: ${project.text}\nStack: ${project.stack.join(", ")}\n${project.repo}`;
  // The most specific topic wins; "about" is the fallback because its words are the most generic.
  const matches = answers.filter((a) => words.some((word) => a.words.some((key) => word === key || (key.length > 3 && word.startsWith(key)))));
  const match = matches.find((a) => a.name !== "about") ?? matches[0];
  if (match) return match.text();
  if (words.some((word) => ["hi", "hello", "hey"].includes(word))) return "Hello! What would you like to know?";
  return `I don't have an answer for that. Try: ${commands}`;
}

export default function Terminal() {
  const [lines, setLines] = useState([]);
  const [value, setValue] = useState("");
  const screen = useRef(null);
  const input = useRef(null);

  useEffect(() => { screen.current.scrollTop = screen.current.scrollHeight; }, [lines]);

  const submit = (event) => {
    event.preventDefault();
    const text = value.trim();
    if (!text) return;
    setLines(text.toLowerCase() === "clear" ? [] : [...lines, { text, answer: reply(text) }]);
    setValue("");
  };

  const bot = <><span className="text-green-400">assistant@portfolio:</span>~$ </>;
  const visitor = <><span className="text-green-400">visitor@portfolio:</span>~$ </>;

  return (
    <div className="overflow-hidden rounded-xl border border-white/5 bg-[#1e1e1e] font-mono text-[13px] leading-5 text-white/90 shadow-2xl">
      <div className="flex items-center justify-between bg-[#323232] px-4 py-2">
        <span className="flex gap-2" aria-hidden="true">
          <span className="h-3 w-3 rounded-full bg-[#ff5f56]" /><span className="h-3 w-3 rounded-full bg-[#ffbd2e]" /><span className="h-3 w-3 rounded-full bg-[#27c93f]" />
        </span>
        <span className="text-xs text-white/60">khushi — portfolio</span>
        <button type="button" className="text-[11px] tracking-[0.2em] text-white/70 uppercase hover:text-white" onClick={() => setLines([])}>Clear</button>
      </div>
      <div ref={screen} className="h-[45vh] min-h-72 space-y-3 overflow-y-auto p-6" onClick={() => { if (!String(window.getSelection())) input.current.focus({ preventScroll: true }); }}>
        <p>{bot}{welcome}</p>
        <div className="space-y-3" aria-live="polite">
          {lines.map(({ text, answer }, i) => (
            <div key={i} className="space-y-3">
              <p className="wrap-anywhere">{visitor}{text}</p>
              <p className="wrap-anywhere whitespace-pre-wrap">{bot}{answer}</p>
            </div>
          ))}
        </div>
        <form className="flex gap-2" onSubmit={submit}>
          <label htmlFor="ask" className="shrink-0">{visitor}</label>
          <input
            id="ask" ref={input} value={value} onChange={(event) => setValue(event.target.value)}
            className="min-w-0 flex-1 bg-transparent text-base leading-5 outline-none placeholder:text-white/45 sm:text-[13px]"
            placeholder={`Ask about ${profile.name}…`} autoComplete="off" autoCapitalize="off" spellCheck="false" maxLength={200}
          />
        </form>
      </div>
    </div>
  );
}
