"use client";

import React, { useEffect, useState } from "react";
import { Search, Users, CheckCircle2, Clock, Building2 } from "lucide-react";

interface PublicTeam {
  id: number;
  teamCode: string;
  generatedTeamId: string | null;
  teamName: string;
  category: string;
  institution: string;
  memberCount: number;
  paymentStatus: string;
  registrationStatus: string;
  memberNames: string[];
}

export function TeamSearchBox() {
  const [query, setQuery] = useState("");
  const [teams, setTeams] = useState<PublicTeam[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(true);
      fetch(`/api/stats?q=${encodeURIComponent(query)}`)
        .then((r) => r.json())
        .then((d) => setTeams(d.teams || []))
        .catch(() => {})
        .finally(() => setLoading(false));
    }, 250);
    return () => clearTimeout(timer);
  }, [query]);

  return (
    <div className="rounded-3xl border border-purple-200/80 bg-white/90 p-6 shadow-xl shadow-purple-900/5 backdrop-blur-md dark:border-purple-900/50 dark:bg-[#140B29]/90">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h3 className="text-lg font-bold text-slate-900 dark:text-white">
            Live Registered Teams Directory
          </h3>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Search by team name, institution, or Team ID to verify registration status.
          </p>
        </div>
        <div className="relative w-full sm:w-80">
          <Search className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search team or institute..."
            className="w-full rounded-xl border border-purple-200 bg-purple-50/40 py-2.5 pl-10 pr-4 text-sm outline-none transition focus:border-[#D926A9] focus:bg-white dark:border-purple-800 dark:bg-[#1C1138] dark:text-white"
          />
        </div>
      </div>

      <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {loading ? (
          Array.from({ length: 3 }).map((_, i) => (
            <div
              key={i}
              className="h-28 animate-pulse rounded-2xl bg-purple-100/70 dark:bg-purple-900/30"
            />
          ))
        ) : teams.length === 0 ? (
          <div className="col-span-full rounded-2xl border border-dashed border-purple-200 p-6 text-center text-sm text-slate-500 dark:border-purple-800 dark:text-slate-400">
            No teams matched &ldquo;{query}&rdquo;.
          </div>
        ) : (
          teams.slice(0, 6).map((t) => (
            <div
              key={t.id}
              className="flex flex-col justify-between rounded-2xl border border-purple-100 bg-purple-50/40 p-4 transition hover:border-[#D926A9]/50 dark:border-purple-900/40 dark:bg-[#1B1035]/70"
            >
              <div>
                <div className="flex items-start justify-between gap-2">
                  <span className="font-mono text-[11px] font-bold text-[#D926A9]">
                    {t.generatedTeamId || t.teamCode}
                  </span>
                  {t.registrationStatus === "accepted" ? (
                    <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-2 py-0.5 text-[10px] font-bold text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300">
                      <CheckCircle2 className="h-3 w-3" /> Verified
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1 rounded-full bg-amber-100 px-2 py-0.5 text-[10px] font-bold text-amber-700 dark:bg-amber-950/60 dark:text-amber-300">
                      <Clock className="h-3 w-3" /> Pending
                    </span>
                  )}
                </div>
                <h4 className="mt-1.5 font-bold text-slate-900 dark:text-white">
                  {t.teamName}
                </h4>
                <p className="mt-0.5 flex items-center gap-1.5 text-xs text-slate-600 dark:text-slate-300">
                  <Building2 className="h-3.5 w-3.5 shrink-0 text-[#54089E] dark:text-fuchsia-300" />
                  <span className="truncate">{t.institution}</span>
                </p>
              </div>
              <div className="mt-3 flex items-center justify-between border-t border-purple-100 pt-2.5 text-[11px] text-slate-500 dark:border-purple-900/40 dark:text-slate-400">
                <span className="rounded-md bg-purple-100 px-2 py-0.5 font-semibold text-[#54089E] dark:bg-purple-900/50 dark:text-purple-200">
                  {t.category}
                </span>
                <span className="flex items-center gap-1">
                  <Users className="h-3.5 w-3.5" /> {t.memberCount} Members
                </span>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
