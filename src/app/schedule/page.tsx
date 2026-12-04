import React from "react";
import Link from "next/link";
import { CONTEST_INFO, CONTEST_SCHEDULE } from "@/lib/contest-data";
import { Calendar, Clock, MapPin, ArrowRight } from "lucide-react";

export default function SchedulePage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="mb-10 text-center">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-purple-100 px-3.5 py-1 text-xs font-bold uppercase tracking-widest text-[#54089E] dark:bg-purple-900/50 dark:text-fuchsia-300">
          <Calendar className="h-3.5 w-3.5 text-[#D926A9]" /> {CONTEST_INFO.date}
        </span>
        <h1 className="mt-3 text-3xl font-extrabold text-slate-900 sm:text-4xl dark:text-white">
          Schedule for Contest Day
        </h1>
        <p className="mt-2 flex items-center justify-center gap-2 text-sm text-slate-600 dark:text-slate-300">
          <MapPin className="h-4 w-4 text-[#D926A9]" />
          {CONTEST_INFO.venueTitle}, {CONTEST_INFO.venueAddress}
        </p>
      </div>

      <div className="overflow-hidden rounded-3xl border border-purple-200/80 bg-white shadow-lg dark:border-purple-900/50 dark:bg-[#140B29]">
        <div className="grid grid-cols-3 bg-gradient-to-r from-[#54089E] to-[#7E12C4] px-6 py-3.5 text-xs font-bold uppercase tracking-wider text-white">
          <div className="col-span-2">Task / Activity</div>
          <div className="text-right">Time</div>
        </div>
        <div className="divide-y divide-purple-100 dark:divide-purple-900/40">
          {CONTEST_SCHEDULE.map((item) => (
            <div
              key={item.title}
              className={`grid grid-cols-1 gap-2 px-6 py-5 sm:grid-cols-3 sm:items-center ${
                item.highlight ? "bg-purple-50/70 dark:bg-purple-950/30" : ""
              }`}
            >
              <div className="sm:col-span-2">
                <div className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full bg-[#D926A9]" />
                  <h2 className="font-bold text-slate-900 dark:text-white">
                    {item.title}
                  </h2>
                  <span className="rounded bg-purple-100 px-2 py-0.5 text-[10px] font-bold uppercase text-[#54089E] dark:bg-purple-900/50 dark:text-fuchsia-300">
                    {item.tag}
                  </span>
                </div>
                <p className="mt-1 pl-4 text-xs text-slate-600 dark:text-slate-300">
                  {item.description}
                </p>
              </div>
              <div className="flex items-center gap-1.5 pl-4 font-mono text-xs font-bold text-[#54089E] sm:justify-end sm:pl-0 dark:text-fuchsia-300">
                <Clock className="h-3.5 w-3.5 text-[#D926A9]" />
                {item.time}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-8 flex justify-center">
        <Link
          href="/register"
          className="inline-flex items-center gap-2 rounded-2xl bg-gradient-to-r from-[#54089E] to-[#D926A9] px-7 py-3 text-sm font-bold text-white shadow-lg"
        >
          Register Your Team <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </div>
  );
}
