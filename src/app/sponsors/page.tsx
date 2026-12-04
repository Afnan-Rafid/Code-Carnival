import React from "react";
import Link from "next/link";
import { db } from "@/db";
import { sponsors } from "@/db/schema";
import { ensureSeeded } from "@/lib/seed";
import { asc } from "drizzle-orm";
import { Sparkles, ExternalLink } from "lucide-react";

export const dynamic = "force-dynamic";

export default async function SponsorsPage() {
  let list: Array<{
    id: string;
    name: string;
    tier: string;
    website: string | null;
    description: string | null;
    logoText: string | null;
    logoUrl: string | null;
  }> = [];

  try {
    await ensureSeeded();
    list = await db
      .select({
        id: sponsors.id,
        name: sponsors.name,
        tier: sponsors.tier,
        website: sponsors.website,
        description: sponsors.description,
        logoText: sponsors.logoText,
        logoUrl: sponsors.logoUrl,
      })
      .from(sponsors)
      .orderBy(asc(sponsors.displayOrder), asc(sponsors.id));
  } catch (err) {
    console.error("Sponsors load error:", err);
  }

  const tiers = ["Gold", "Silver", "Bronze", "Academic", "Community", "Media"];

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="mb-12 text-center">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-purple-100 px-3.5 py-1 text-xs font-bold uppercase tracking-widest text-[#54089E] dark:bg-purple-900/50 dark:text-fuchsia-300">
          <Sparkles className="h-3.5 w-3.5 text-[#D926A9]" /> Our Partners
        </span>
        <h1 className="mt-3 text-3xl font-extrabold text-slate-900 sm:text-4xl dark:text-white">
          Sponsors & Institutional Partners
        </h1>
        <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
          CodeCarnival 1.0 is made possible by national technical education boards,
          ministries, and industry patrons.
        </p>
      </div>

      <div className="space-y-10">
        {tiers.map((tier) => {
          const items = list.filter((s) => s.tier === tier);
          if (items.length === 0) return null;
          return (
            <div key={tier}>
              <h2 className="mb-4 text-center text-xs font-bold uppercase tracking-widest text-[#D926A9]">
                {tier} {tier === "Gold" || tier === "Silver" || tier === "Bronze" ? "Sponsors" : "Partners"}
              </h2>
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {items.map((sp) => (
                  <div
                    key={sp.id}
                    className="flex flex-col justify-between rounded-2xl border border-purple-200/80 bg-white p-6 shadow-sm dark:border-purple-900/50 dark:bg-[#140B29]"
                  >
                    <div>
                      <div className="flex h-36 w-full items-center justify-center rounded-2xl bg-white p-2">

                        {sp.logoUrl ? (
                          <img
                            src={sp.logoUrl}
                            alt={sp.name}
                            className="h-full w-full object-cover rounded-xl"
                          />
                        ) : (
                          <div className="rounded-xl bg-gradient-to-r from-[#54089E] to-[#D926A9] px-4 py-2 font-mono text-sm font-black text-white">
                            {sp.logoText || sp.name}
                          </div>
                        )}

                      </div>
                      <h3 className="mt-3 text-lg font-bold text-slate-900 dark:text-white">
                        {sp.name}
                      </h3>
                      {sp.description && (
                        <p className="mt-1 text-xs text-slate-600 dark:text-slate-300">
                          {sp.description}
                        </p>
                      )}
                    </div>
                    {sp.website && (
                      <a
                        href={sp.website}
                        target="_blank"
                        rel="noreferrer"
                        className="mt-4 inline-flex items-center gap-1 text-xs font-bold text-[#54089E] hover:text-[#D926A9] dark:text-fuchsia-300"
                      >
                        Visit Website <ExternalLink className="h-3.5 w-3.5" />
                      </a>
                    )}
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>

      <div className="mt-14 rounded-3xl border border-purple-200 bg-gradient-to-r from-[#54089E] to-[#D926A9] p-8 text-center text-white shadow-xl">
        <h2 className="text-2xl font-extrabold">Interested in Sponsoring CodeCarnival 1.0?</h2>
        <p className="mx-auto mt-2 max-w-xl text-sm text-purple-100">
          Connect your brand with Bangladesh&apos;s brightest polytechnic and
          school programming talent on 9 January 2027.
        </p>
        <Link
          href="/contact"
          className="mt-5 inline-block rounded-xl bg-white px-6 py-2.5 text-sm font-bold text-[#54089E] shadow"
        >
          Partner With Us →
        </Link>
      </div>
    </div>
  );
}
