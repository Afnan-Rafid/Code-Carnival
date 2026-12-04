"use client";

import React, { useEffect, useState } from "react";
import { CONTEST_INFO } from "@/lib/contest-data";

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

function calculateTimeLeft(): TimeLeft {
  const target = new Date(CONTEST_INFO.dateIso).getTime();
  const now = Date.now();
  const diff = Math.max(0, target - now);

  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  };
}

export function CountdownTimer() {
  const [timeLeft, setTimeLeft] = useState<TimeLeft | null>(null);

  useEffect(() => {
    setTimeLeft(calculateTimeLeft());
    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const units = [
    { label: "Days", value: timeLeft?.days ?? 0 },
    { label: "Hours", value: timeLeft?.hours ?? 0 },
    { label: "Minutes", value: timeLeft?.minutes ?? 0 },
    { label: "Seconds", value: timeLeft?.seconds ?? 0 },
  ];

  return (
    <div className="inline-grid grid-cols-4 gap-2.5 sm:gap-4">
      {units.map((u) => (
        <div
          key={u.label}
          className="flex min-w-[68px] flex-col items-center justify-center rounded-2xl border border-purple-200/80 bg-white/85 px-3 py-2.5 shadow-lg shadow-purple-900/5 backdrop-blur-md sm:min-w-[84px] sm:px-4 sm:py-3 dark:border-purple-700/40 dark:bg-[#170D30]/85"
        >
          <span className="font-mono text-2xl font-extrabold tracking-tight text-[#54089E] sm:text-3xl dark:text-white">
            {timeLeft === null ? "--" : String(u.value).padStart(2, "0")}
          </span>
          <span className="mt-0.5 text-[10px] font-bold uppercase tracking-widest text-[#D926A9] sm:text-[11px]">
            {u.label}
          </span>
        </div>
      ))}
    </div>
  );
}
