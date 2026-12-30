"use client";

import React, { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { CheckCircle2, Send } from "lucide-react";

export function ContactForm() {
  const searchParams = useSearchParams();
  const initialSubject = searchParams.get("subject") || "";

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState(initialSubject);
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (initialSubject) setSubject(initialSubject);
  }, [initialSubject]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName.trim() || !email.trim() || !subject.trim() || !message.trim()) {
      return;
    }
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="rounded-xl border border-[#199DC7]/30 bg-[#FFFFFF] p-8 sm:p-10 text-center space-y-4">
        <div className="mx-auto inline-flex h-12 w-12 items-center justify-center rounded-full bg-[#199DC7]/10 text-[#199DC7]">
          <CheckCircle2 className="h-6 w-6" />
        </div>
        <h3 className="text-xl font-bold text-[#1A252C]">Message Received</h3>
        <p className="text-sm leading-relaxed text-slate-600 max-w-md mx-auto">
          Thank you, {fullName}. Your enquiry regarding{" "}
          <span className="font-semibold text-[#1A252C]">{subject}</span> has been
          recorded. You can also reach us directly at{" "}
          <a href="mailto:admin@mavicaviation.com" className="text-[#199DC7] underline">
            admin@mavicaviation.com
          </a>
          .
        </p>
        <button
          type="button"
          onClick={() => {
            setSubmitted(false);
            setFullName("");
            setEmail("");
            setSubject("");
            setMessage("");
          }}
          className="cursor-pointer rounded-md border border-slate-300 px-5 py-2.5 text-sm font-semibold text-[#1A252C] hover:border-[#199DC7] hover:text-[#199DC7]"
        >
          Send Another Message
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-xl border border-slate-200 bg-[#FFFFFF] p-6 sm:p-8 space-y-5"
    >
      <div>
        <label
          htmlFor="fullName"
          className="block text-sm font-semibold text-[#1A252C] mb-1.5"
        >
          Full Name
        </label>
        <input
          id="fullName"
          name="fullName"
          type="text"
          required
          value={fullName}
          onChange={(e) => setFullName(e.target.value)}
          placeholder="Your full name"
          className="w-full rounded-md border border-slate-300 bg-[#FFFFFF] px-4 py-2.5 text-sm text-[#1A252C] placeholder:text-slate-400 focus:border-[#199DC7] focus:outline-none focus:ring-1 focus:ring-[#199DC7]"
        />
      </div>

      <div>
        <label
          htmlFor="email"
          className="block text-sm font-semibold text-[#1A252C] mb-1.5"
        >
          Email
        </label>
        <input
          id="email"
          name="email"
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="you@company.com"
          className="w-full rounded-md border border-slate-300 bg-[#FFFFFF] px-4 py-2.5 text-sm text-[#1A252C] placeholder:text-slate-400 focus:border-[#199DC7] focus:outline-none focus:ring-1 focus:ring-[#199DC7]"
        />
      </div>

      <div>
        <label
          htmlFor="subject"
          className="block text-sm font-semibold text-[#1A252C] mb-1.5"
        >
          Subject
        </label>
        <input
          id="subject"
          name="subject"
          type="text"
          required
          value={subject}
          onChange={(e) => setSubject(e.target.value)}
          placeholder="Aerial Mapping / Hydrographic Survey / DaaS"
          className="w-full rounded-md border border-slate-300 bg-[#FFFFFF] px-4 py-2.5 text-sm text-[#1A252C] placeholder:text-slate-400 focus:border-[#199DC7] focus:outline-none focus:ring-1 focus:ring-[#199DC7]"
        />
      </div>

      <div>
        <label
          htmlFor="message"
          className="block text-sm font-semibold text-[#1A252C] mb-1.5"
        >
          Message
        </label>
        <textarea
          id="message"
          name="message"
          rows={5}
          required
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Tell us about your project requirements..."
          className="w-full rounded-md border border-slate-300 bg-[#FFFFFF] px-4 py-2.5 text-sm text-[#1A252C] placeholder:text-slate-400 focus:border-[#199DC7] focus:outline-none focus:ring-1 focus:ring-[#199DC7]"
        />
      </div>

      <button
        type="submit"
        className="inline-flex w-full sm:w-auto cursor-pointer items-center justify-center gap-2 rounded-md bg-[#199DC7] px-7 py-3.5 text-sm font-semibold text-[#FFFFFF] transition-colors hover:bg-[#E24C4A]"
      >
        <Send className="h-4 w-4" />
        <span>Send a Message</span>
      </button>
    </form>
  );
}
