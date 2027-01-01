"use client";

import { useState } from "react";
import { CircleCheck, Send } from "lucide-react";
import { contact, gmail, profile } from "@/content/site";

const field = "mt-1.5 w-full rounded-xl border border-white/20 bg-white/10 px-4 py-3 text-base text-white placeholder:text-white/55 focus:ring-2 focus:ring-violet-300 focus:outline-none";
const label = "block text-sm font-semibold text-white";

export default function ContactForm() {
  const [status, setStatus] = useState("idle"); // idle, sending, sent or error

  // Web3Forms emails the message to the inbox behind the key; replies go to the visitor's address.
  const submit = async (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    data.append("access_key", profile.formKey);
    data.append("from_name", "Portfolio contact form");
    data.append("subject", `Portfolio: ${data.get("reason")} (${data.get("name")})`);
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
    <form className="space-y-5 rounded-3xl bg-linear-to-br from-indigo-950 via-violet-900 to-fuchsia-800 p-6 text-white shadow-xl sm:p-9" onSubmit={submit}>
      <h2 className="font-display text-3xl font-extrabold tracking-tight">Send me a message</h2>
      <div className="grid gap-5 sm:grid-cols-2">
        <label className={label}>Name<input className={field} name="name" placeholder="Your name" autoComplete="name" maxLength={100} required /></label>
        <label className={label}>Email<input className={field} name="email" type="email" placeholder="you@company.com" autoComplete="email" maxLength={200} required /></label>
      </div>
      <label className={label}>What is it about?
        <select className={field} name="reason">{contact.reasons.map((reason) => <option key={reason} className="bg-white text-slate-900">{reason}</option>)}</select>
      </label>
      <label className={label}>Message<textarea className={`${field} resize-none`} name="message" placeholder="Tell me a little about the role, project or idea" rows={5} maxLength={1500} required /></label>
      {/* Spam trap: people never see this box, bots tick it. */}
      <input type="checkbox" name="botcheck" className="hidden" tabIndex={-1} autoComplete="off" aria-hidden="true" />
      <div className="flex flex-wrap items-center gap-4">
        <button disabled={status === "sending"} className="flex w-full items-center justify-center gap-3 rounded-xl bg-white px-8 py-3 font-bold text-indigo-950 transition-transform hover:-translate-y-0.5 disabled:opacity-60 sm:w-auto"><Send className="h-5 w-5" />{status === "sending" ? "Sending…" : "Send message"}</button>
        <p className="text-sm empty:hidden" role="status">
          {status === "sent" ? <span className="flex items-center gap-2 font-semibold text-emerald-300"><CircleCheck className="h-5 w-5 shrink-0" aria-hidden="true" />Message sent. Thank you!</span>
            : status === "error" ? <span className="text-rose-200">That didn&apos;t send. Please try again, or email <a className="font-semibold underline" href={gmail} target="_blank" rel="noopener noreferrer">{profile.email}</a>.</span>
            : null}
        </p>
      </div>
    </form>
  );
}
