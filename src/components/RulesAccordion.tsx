"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, ShieldAlert } from "lucide-react";
import { RULES_LIST } from "@/lib/contest-data";

export function RulesAccordion() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="space-y-3">
      {RULES_LIST.map((rule, idx) => {
        const isOpen = openIndex === idx;
        return (
          <div
            key={rule.title}
            className={`overflow-hidden rounded-2xl border transition-all ${
              isOpen
                ? "border-[#D926A9]/50 bg-white shadow-lg shadow-purple-500/5 dark:border-fuchsia-500/40 dark:bg-[#160D2E]"
                : "border-purple-200/70 bg-white/80 hover:border-purple-300 dark:border-purple-900/50 dark:bg-[#120A24]/80"
            }`}
          >
            <button
              type="button"
              onClick={() => setOpenIndex(isOpen ? null : idx)}
              className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
            >
              <div className="flex items-center gap-3">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-purple-100 text-[#54089E] dark:bg-purple-900/50 dark:text-fuchsia-300">
                  <ShieldAlert className="h-4 w-4" />
                </span>
                <span className="font-semibold text-slate-900 dark:text-white">
                  {rule.title}
                </span>
              </div>
              <ChevronDown
                className={`h-5 w-5 shrink-0 text-[#54089E] transition-transform duration-200 dark:text-fuchsia-300 ${
                  isOpen ? "rotate-180" : ""
                }`}
              />
            </button>
            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.22 }}
                  className="overflow-hidden"
                >
                  <div className="border-t border-purple-100 px-5 py-4 text-sm leading-relaxed text-slate-600 dark:border-purple-900/40 dark:text-slate-300">
                    {rule.content}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
