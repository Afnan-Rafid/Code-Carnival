import React from "react";
import {
  FACULTY_COMMITTEE,
  STUDENT_COMMITTEE,
  SOCIAL_LINKS,
} from "@/lib/contest-data";
import { Phone, Mail, ExternalLink, Users } from "lucide-react";

export default function CommitteePage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="mb-12 text-center">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-purple-100 px-3.5 py-1 text-xs font-bold uppercase tracking-widest text-[#54089E] dark:bg-purple-900/50 dark:text-fuchsia-300">
          <Users className="h-3.5 w-3.5 text-[#D926A9]" /> Leadership & Organizers
        </span>
        <h1 className="mt-3 text-3xl font-extrabold text-slate-900 sm:text-4xl dark:text-white">
          Organizing Committee
        </h1>
        <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
          Faculty Conveners, Advisors, and DPI-CPC Student Coordinators behind
          CodeCarnival 1.0.
        </p>
      </div>

      <h2 className="mb-4 text-sm font-bold uppercase tracking-widest text-[#D926A9]">
        Convener & Faculty Committee
      </h2>
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {FACULTY_COMMITTEE.map((m) => (
          <div
            key={m.email}
            className="flex flex-col justify-between rounded-2xl border border-purple-200/80 bg-white p-5 shadow-sm dark:border-purple-900/50 dark:bg-[#140B29]"
          >
            <div>
              <div className="flex items-center gap-3">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-[#54089E] to-[#D926A9] font-bold text-white">
                  {m.initials}
                </div>
                <div>
                  <div className="text-[11px] font-bold uppercase text-[#D926A9]">
                    {m.role}
                  </div>
                  <h3 className="font-bold text-slate-900 dark:text-white">
                    {m.name}
                  </h3>
                </div>
              </div>
              <p className="mt-3 text-xs text-slate-600 dark:text-slate-300">
                {m.designation}
              </p>
            </div>
            <div className="mt-4 space-y-1.5 border-t border-purple-100 pt-3 text-xs dark:border-purple-900/40">
              <div className="flex items-center gap-2">
                <Phone className="h-3.5 w-3.5 text-[#D926A9]" />
                <span>{m.phone}</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="h-3.5 w-3.5 text-[#D926A9]" />
                <span className="truncate">{m.email}</span>
              </div>
              <a
                href={m.linkedin}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 pt-1 font-bold text-[#54089E] dark:text-fuchsia-300"
              >
                <ExternalLink className="h-3.5 w-3.5" /> LinkedIn
              </a>
            </div>
          </div>
        ))}
      </div>

      <h2 className="mb-4 mt-12 text-sm font-bold uppercase tracking-widest text-[#D926A9]">
        DPI-CPC Student Executive Leads
      </h2>
      <div className="grid gap-5 sm:grid-cols-3">
        {STUDENT_COMMITTEE.map((m) => (
          <div
            key={m.email}
            className="rounded-2xl border border-purple-200/80 bg-white p-5 shadow-sm dark:border-purple-900/50 dark:bg-[#140B29]"
          >
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-purple-100 font-bold text-[#54089E] dark:bg-purple-900/50 dark:text-fuchsia-300">
                {m.initials}
              </div>
              <div>
                <div className="text-[11px] font-bold uppercase text-[#D926A9]">
                  {m.role}
                </div>
                <h3 className="font-bold text-slate-900 dark:text-white">
                  {m.name}
                </h3>
              </div>
            </div>
            <p className="mt-2.5 text-xs text-slate-600 dark:text-slate-300">
              {m.designation}
            </p>
            <div className="mt-3 space-y-1 border-t border-purple-100 pt-2.5 text-xs dark:border-purple-900/40">
              <div className="flex items-center gap-2">
                <Phone className="h-3.5 w-3.5 text-[#D926A9]" />
                <span>{m.phone}</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="h-3.5 w-3.5 text-[#D926A9]" />
                <span className="truncate">{m.email}</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-10 grid gap-4 sm:grid-cols-2">
        {SOCIAL_LINKS.map((s) => (
          <a
            key={s.url}
            href={s.url}
            target="_blank"
            rel="noreferrer"
            className="flex items-center justify-between rounded-2xl border border-purple-200 bg-white p-5 font-bold text-[#54089E] shadow-sm hover:border-[#D926A9] dark:border-purple-900/50 dark:bg-[#140B29] dark:text-fuchsia-300"
          >
            <span>{s.name}</span>
            <ExternalLink className="h-4 w-4" />
          </a>
        ))}
      </div>
    </div>
  );
}
