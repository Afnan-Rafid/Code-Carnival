import React from "react";
import Link from "next/link";
import { RulesAccordion } from "@/components/RulesAccordion";
import { CONTEST_INFO } from "@/lib/contest-data";
import { ShieldCheck, ArrowRight, CheckCircle2 } from "lucide-react";

export default function RulesPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="mb-10 text-center">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-purple-100 px-3.5 py-1 text-xs font-bold uppercase tracking-widest text-[#54089E] dark:bg-purple-900/50 dark:text-fuchsia-300">
          <ShieldCheck className="h-3.5 w-3.5 text-[#D926A9]" /> Official Rulebook
        </span>
        <h1 className="mt-3 text-3xl font-extrabold text-slate-900 sm:text-4xl dark:text-white">
          Rules & Regulations — {CONTEST_INFO.edition}
        </h1>
        <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
          ICPC-standard scoring, eligibility, and onsite conduct rules for{" "}
          {CONTEST_INFO.date}.
        </p>
      </div>

      <RulesAccordion />

      <div className="mt-10 rounded-3xl border border-purple-200 bg-white p-6 shadow-sm dark:border-purple-900/50 dark:bg-[#140B29]">
        <h2 className="text-lg font-bold text-slate-900 dark:text-white">
          Quick Checklist Before Contest Day
        </h2>
        <div className="mt-4 grid gap-3 text-sm sm:grid-cols-2">
          {[
            "Bring original Institution Student ID card for all members",
            "Arrive at 71 Auditorium, Daffodil Plaza by 8:00 AM",
            "Print or save your Registration Slip from the Dashboard",
            "No personal laptops, mobile phones, or smartwatches in arena",
          ].map((item) => (
            <div key={item} className="flex items-start gap-2">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />
              <span className="text-slate-700 dark:text-slate-300">{item}</span>
            </div>
          ))}
        </div>
        <div className="mt-6 flex justify-end">
          <Link
            href="/register"
            className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#54089E] to-[#D926A9] px-5 py-2.5 text-sm font-bold text-white"
          >
            Proceed to Registration <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}
