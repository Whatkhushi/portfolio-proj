"use client";

import { useState } from "react";
import { CircleCheck, Send } from "lucide-react";
import { profile } from "@/content/site";

const field = "w-full rounded-xl border border-white/15 bg-white/5 px-4 py-3 text-white placeholder:text-white/60 focus:ring-2 focus:ring-violet-400 focus:outline-none";

export default function ContactForm() {
  const [status, setStatus] = useState("idle"); // idle, sending, sent or error

  // Web3Forms emails the message to Khushi; replies go to the visitor's address.
  const submit = async (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    data.append("access_key", profile.formKey);
    data.append("from_name", "Portfolio contact form");
    setStatus("sending");
    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { Accept: "application/json" },
        body: data,
        signal: AbortSignal.timeout(20000),
      });
      const result = await response.json();
      if (!response.ok || !result.success) throw new Error(result.message);
      form.reset();
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  };

  return (
    <form className="flex w-full flex-1 flex-col gap-4" onSubmit={submit}>
      <input className={field} name="name" aria-label="Your name" placeholder="Your Name" autoComplete="name" maxLength={100} required />
      <input className={field} name="email" type="email" aria-label="Your email" placeholder="Your Email" autoComplete="email" maxLength={200} required />
      <input className={field} name="subject" aria-label="Subject" placeholder="Subject / Title" maxLength={150} required />
      <textarea className={`${field} resize-none`} name="message" aria-label="Your message" placeholder="Your Message" rows={4} maxLength={1500} required />
      {/* Spam trap: people never see this box, bots tick it. */}
      <input type="checkbox" name="botcheck" className="hidden" tabIndex={-1} autoComplete="off" aria-hidden="true" />
      <div className="mt-2 flex flex-wrap items-center justify-between gap-4">
        <p className="min-w-0 flex-1 basis-48 text-sm text-white/75" role="status">
          {status === "sent" ? <span className="flex items-center gap-2 font-semibold text-emerald-300"><CircleCheck className="h-5 w-5 shrink-0" aria-hidden="true" />Message sent. Thank you!</span>
            : status === "error" ? <span className="text-rose-200">That didn&apos;t send. Please try again, or email <a className="font-semibold underline" href={`mailto:${profile.email}`}>{profile.email}</a>.</span>
            : "Sent securely through Web3Forms."}
        </p>
        <button disabled={status === "sending"} className="flex w-full items-center justify-center gap-3 rounded-xl bg-white px-8 py-3 text-lg font-bold text-black transition-transform hover:scale-105 disabled:opacity-60 sm:w-auto"><Send className="h-5 w-5" />{status === "sending" ? "Sending…" : "Send Message"}</button>
      </div>
    </form>
  );
}
