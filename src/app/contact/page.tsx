"use client";

import React, { useState } from "react";
import {
  Mail,
  MapPin,
  Phone,
  Send,
  ExternalLink,
  Loader2,
  CheckCircle2,
} from "lucide-react";
import { CONTEST_INFO, SOCIAL_LINKS } from "@/lib/contest-data";
import { useToast } from "@/components/Providers";

export default function ContactPage() {
  const { toast } = useToast();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSending(true);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, phone, subject, message }),
      });
      if (!res.ok) {
        toast({
          title: "Failed to send",
          description: "Please verify all required fields.",
          type: "error",
        });
        return;
      }
      setSent(true);
      setName("");
      setEmail("");
      setPhone("");
      setSubject("");
      setMessage("");
      toast({
        title: "Inquiry Submitted",
        description: "Our organizing committee will respond shortly.",
        type: "success",
      });
    } finally {
      setSending(false);
    }
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="mb-10 text-center">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-purple-100 px-3.5 py-1 text-xs font-bold uppercase tracking-widest text-[#54089E] dark:bg-purple-900/50 dark:text-fuchsia-300">
          Support & Venue
        </span>
        <h1 className="mt-3 text-3xl font-extrabold text-slate-900 sm:text-4xl dark:text-white">
          Contact CodeCarnival 1.0
        </h1>
        <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
          Reach our organizing team for registration help, payment verification,
          or institutional partnerships.
        </p>
      </div>

      <div className="grid gap-8 lg:grid-cols-2">
        {/* Form */}
        <div className="rounded-3xl border border-purple-200/80 bg-white p-7 shadow-sm dark:border-purple-900/50 dark:bg-[#140B29]">
          <h2 className="text-xl font-bold text-slate-900 dark:text-white">
            Send a Message
          </h2>
          {sent ? (
            <div className="mt-6 rounded-2xl border border-emerald-200 bg-emerald-50 p-6 text-center dark:border-emerald-900/50 dark:bg-emerald-950/30">
              <CheckCircle2 className="mx-auto h-10 w-10 text-emerald-500" />
              <h3 className="mt-2 font-bold text-slate-900 dark:text-white">
                Message Received!
              </h3>
              <p className="mt-1 text-xs text-slate-600 dark:text-slate-300">
                Thank you for contacting CodeCarnival 2027. We&apos;ll get back
                to you soon.
              </p>
              <button
                type="button"
                onClick={() => setSent(false)}
                className="mt-4 rounded-xl bg-[#54089E] px-4 py-2 text-xs font-bold text-white"
              >
                Send Another Message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="mt-5 space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <input
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your Name *"
                  className="rounded-xl border border-purple-200 bg-purple-50/30 px-3.5 py-2.5 text-sm outline-none focus:border-[#D926A9] dark:border-purple-800 dark:bg-[#1C1138]"
                />
                <input
                  required
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Email Address *"
                  className="rounded-xl border border-purple-200 bg-purple-50/30 px-3.5 py-2.5 text-sm outline-none focus:border-[#D926A9] dark:border-purple-800 dark:bg-[#1C1138]"
                />
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <input
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="Phone (Optional)"
                  className="rounded-xl border border-purple-200 bg-purple-50/30 px-3.5 py-2.5 text-sm outline-none focus:border-[#D926A9] dark:border-purple-800 dark:bg-[#1C1138]"
                />
                <input
                  required
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  placeholder="Subject *"
                  className="rounded-xl border border-purple-200 bg-purple-50/30 px-3.5 py-2.5 text-sm outline-none focus:border-[#D926A9] dark:border-purple-800 dark:bg-[#1C1138]"
                />
              </div>
              <textarea
                required
                rows={4}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Write your question or inquiry..."
                className="w-full rounded-xl border border-purple-200 bg-purple-50/30 px-3.5 py-2.5 text-sm outline-none focus:border-[#D926A9] dark:border-purple-800 dark:bg-[#1C1138]"
              />
              <button
                type="submit"
                disabled={sending}
                className="inline-flex items-center gap-2 rounded-2xl bg-gradient-to-r from-[#54089E] to-[#D926A9] px-6 py-3 text-sm font-bold text-white shadow-lg"
              >
                {sending ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : (
                  <Send className="h-4 w-4" />
                )}
                Submit Inquiry
              </button>
            </form>
          )}
        </div>

        {/* Contact Info + Map */}
        <div className="space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="rounded-2xl border border-purple-200/80 bg-white p-5 dark:border-purple-900/50 dark:bg-[#140B29]">
              <Phone className="h-5 w-5 text-[#D926A9]" />
              <h3 className="mt-2 font-bold">Phone</h3>
              <p className="mt-1 text-xs text-slate-600 dark:text-slate-300">
                +88 01609277637 (Nahid, DPI-CPC)
              </p>
              <p className="text-xs text-slate-600 dark:text-slate-300">
                +88 01713493243 (K.M. Parvez Boby)
              </p>
            </div>
            <div className="rounded-2xl border border-purple-200/80 bg-white p-5 dark:border-purple-900/50 dark:bg-[#140B29]">
              <Mail className="h-5 w-5 text-[#D926A9]" />
              <h3 className="mt-2 font-bold">Email</h3>
              <p className="mt-1 text-xs text-slate-600 dark:text-slate-300">
                head.computer@dpi.ac
              </p>
              <p className="text-xs text-slate-600 dark:text-slate-300">
                boby.bd@daffodil.group
              </p>
            </div>
          </div>

          <div className="rounded-2xl border border-purple-200/80 bg-white p-5 dark:border-purple-900/50 dark:bg-[#140B29]">
            <div className="flex items-center gap-2 font-bold">
              <MapPin className="h-5 w-5 text-[#D926A9]" />
              <span>
                {CONTEST_INFO.venueTitle}, {CONTEST_INFO.venueAddress}
              </span>
            </div>
            <div className="mt-3 flex flex-wrap gap-2">
              {SOCIAL_LINKS.map((s) => (
                <a
                  key={s.url}
                  href={s.url}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-xl bg-purple-100 px-3 py-1.5 text-xs font-bold text-[#54089E] dark:bg-purple-900/50 dark:text-fuchsia-300"
                >
                  {s.name} <ExternalLink className="h-3.5 w-3.5" />
                </a>
              ))}
            </div>
          </div>

          <div className="overflow-hidden rounded-3xl border border-purple-200/80 bg-white dark:border-purple-900/50 dark:bg-[#140B29]">
            <iframe
              title="Daffodil Plaza Map"
              src="https://maps.google.com/maps?q=Daffodil+Plaza+Sobhanbag+Dhaka&t=&z=16&ie=UTF8&iwloc=&output=embed"
              className="h-60 w-full border-0"
              loading="lazy"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
