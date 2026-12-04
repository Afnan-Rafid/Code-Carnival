"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUp, Rocket } from "lucide-react";

export function FloatingActions() {
  const [visible, setVisible] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 360);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const hideRegister =
    pathname === "/register" ||
    pathname === "/admin" ||
    pathname === "/dashboard";

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 20 }}
          className="no-print fixed bottom-5 left-5 z-40 flex items-center gap-2.5"
        >
          {!hideRegister && (
            <Link
              href="/register"
              className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#54089E] via-[#7E12C4] to-[#D926A9] px-4 py-2.5 text-xs font-bold text-white shadow-xl shadow-purple-700/30 transition hover:scale-105"
            >
              <Rocket className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5" />
              Register Now
            </Link>
          )}
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-purple-200 bg-white/90 text-[#54089E] shadow-lg backdrop-blur-md transition hover:-translate-y-0.5 hover:bg-purple-50 dark:border-purple-800 dark:bg-[#160D2E]/90 dark:text-fuchsia-300"
            aria-label="Back to top"
            title="Back to top"
          >
            <ArrowUp className="h-4 w-4" />
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
