"use client";

import { Send } from "lucide-react";
import { profile } from "@/content/site";

const field = "w-full rounded-xl border border-white/15 bg-white/5 px-4 py-3 text-white placeholder:text-white/60 focus:ring-2 focus:ring-violet-400 focus:outline-none";

export default function ContactForm() {
  // There is no server: this opens the visitor's email app with the message filled in.
  const submit = (event) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const body = `${data.get("message")}\n\n${data.get("name")}`;
    window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(data.get("subject"))}&body=${encodeURIComponent(body)}`;
  };
  return (
    <form className="flex w-full flex-1 flex-col gap-4" onSubmit={submit}>
      <input className={field} name="name" aria-label="Your name" placeholder="Your Name" autoComplete="name" required />
      <input className={field} name="subject" aria-label="Subject" placeholder="Subject / Title" required />
      <textarea className={`${field} resize-none`} name="message" aria-label="Your message" placeholder="Your Message" rows={4} maxLength={1500} required />
      <div className="mt-2 flex flex-wrap items-center justify-between gap-4">
        <p className="text-sm text-white/70">Opens in your email app.</p>
        <button className="flex w-full items-center justify-center gap-3 rounded-xl bg-white px-8 py-3 text-lg font-bold text-black transition-transform hover:scale-105 sm:w-auto"><Send className="h-5 w-5" />Send Message</button>
      </div>
    </form>
  );
}
