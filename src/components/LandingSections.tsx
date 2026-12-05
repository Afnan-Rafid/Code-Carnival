"use client";
import { useEffect, useState } from "react";
import { createSupabaseBrowserClient } from "@/lib/supabase/client";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import {
  Calendar,
  MapPin,
  Trophy,
  Clock,
  Users,
  Code2,
  CalendarCheck,
  ArrowRight,
  CheckCircle2,
  Sparkles,
  Laptop,
  Globe,
  Building2,
  GraduationCap,
  FileText,
  CreditCard,
  Upload,
  ShieldCheck,
  MailCheck,
  Phone,
  Mail,
  ExternalLink,
  Megaphone,
  Terminal,
  BookOpen,
} from "lucide-react";
import { BrandLogo } from "./BrandLogo";
import { CountdownTimer } from "./CountdownTimer";
import { AnimatedCounter } from "./AnimatedCounter";
import { RulesAccordion } from "./RulesAccordion";
import { FaqAccordion, FaqItem } from "./FaqAccordion";
import { TeamSearchBox } from "./TeamSearchBox";
import {
  CONTEST_INFO,
  CONTEST_SCHEDULE,
  FACULTY_COMMITTEE,
  FEE_TIERS,
  PRIZE_STRUCTURE,
  SOCIAL_LINKS,
  SPECIAL_AWARDS,
  STUDENT_COMMITTEE,
} from "@/lib/contest-data";

export interface SponsorItem {
  id: string;
  name: string;
  tier: string;
  website: string | null;
  description: string | null;
  logoText: string | null;
  logoUrl: string | null;
}

export interface AnnouncementItem {
  id: string;
  title: string;
  content: string;
  type: string;
  createdAt: string | Date;
}

interface LandingProps {
  stats: {
    totalTeams: number;
    verifiedTeams: number;
    polytechnicTeams: number;
    schoolTeams: number;
    totalParticipants: number;
  };
  sponsors: SponsorItem[];
  faqs: FaqItem[];
  announcements: AnnouncementItem[];
}

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.45 } },
};

function SectionHeading({
  eyebrow,
  title,
  subtitle,
}: {
  eyebrow: string;
  title: string;
  subtitle?: string;
}) {
  return (
    <div className="mx-auto mb-10 max-w-2xl text-center">
      <span className="inline-flex items-center gap-1.5 rounded-full border border-purple-200 bg-purple-100/80 px-3.5 py-1 text-xs font-bold uppercase tracking-widest text-[#54089E] dark:border-purple-800/60 dark:bg-purple-950/60 dark:text-fuchsia-300">
        <Sparkles className="h-3.5 w-3.5 text-[#D926A9]" />
        {eyebrow}
      </span>
      <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-300">
          {subtitle}
        </p>
      )}
    </div>
  );
}

export function LandingSections({
  stats,
  sponsors,
  faqs,
  announcements,
}: LandingProps) {

  const [hasTeam, setHasTeam] = useState(false);

  useEffect(() => {
    async function checkTeam() {
      const supabase = createSupabaseBrowserClient();

      if (!supabase) return;

      const {
        data: { session },
      } = await supabase.auth.getSession();

      if (!session?.user) return;


      const { data } = await supabase
        .from("profiles")
        .select("team_id")
        .eq("user_id", session.user.id)
        .single();


      if (data?.team_id) {
        setHasTeam(true);
      }
    }

    checkTeam();
  }, []);





  const sponsorTiers = [
    "Gold",
    "Silver",
    "Bronze",
    "Academic",
    "Community",
    "Media",
  ];

  return (
    <div className="overflow-x-hidden">
      {/* 1. HERO SECTION */}
      <section className="relative overflow-hidden border-b border-purple-200/70 bg-gradient-to-br from-[#FAF5FF] via-white to-[#F5E8FF] pb-16 pt-12 sm:pb-24 sm:pt-16 dark:border-purple-900/40 dark:from-[#0C051C] dark:via-[#120826] dark:to-[#1B0A38]">
        {/* Decorative background code brackets & glow */}
        <div className="pointer-events-none absolute -left-24 -top-24 h-96 w-96 rounded-full bg-fuchsia-500/15 blur-3xl dark:bg-fuchsia-600/20" />
        <div className="pointer-events-none absolute -bottom-24 -right-24 h-96 w-96 rounded-full bg-purple-600/15 blur-3xl dark:bg-purple-600/25" />
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(#7e12c418_1px,transparent_1px)] [background-size:24px_24px] dark:bg-[radial-gradient(#ffffff10_1px,transparent_1px)]" />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-center text-center">
            {/* Live Pill + Edition */}
            <motion.div
              initial={{ opacity: 0, y: -12 }}
              animate={{ opacity: 1, y: 0 }}
              className="mb-6 flex flex-wrap items-center justify-center gap-2.5"
            >
              <span className="inline-flex items-center gap-2 rounded-full bg-[#54089E] px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-white shadow-md shadow-purple-700/25">
                <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" />
                {CONTEST_INFO.edition}
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-purple-300/80 bg-white/80 px-3.5 py-1.5 text-xs font-semibold text-[#54089E] backdrop-blur-md dark:border-purple-700/60 dark:bg-[#190E36]/80 dark:text-fuchsia-300">
                <Users className="h-3.5 w-3.5 text-[#D926A9]" />
                {stats.totalTeams} Teams Registered Live
              </span>
            </motion.div>

            {/* Brand Logo */}
            <motion.div
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.45 }}
              className="mb-4"
            >
              <BrandLogo size="lg" />
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="max-w-4xl text-3xl font-extrabold tracking-tight text-slate-900 sm:text-5xl lg:text-6xl dark:text-white"
            >
              National Level {" "}
              <span className="bg-gradient-to-r from-[#54089E] via-[#9D17B7] to-[#D926A9] bg-clip-text text-transparent dark:from-fuchsia-300 dark:via-purple-300 dark:to-pink-400">
                Programming Contest
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.18 }}
              className="mt-4 max-w-2xl text-sm font-medium text-slate-600 sm:text-lg dark:text-slate-300"
            >
              Unleash algorithmic brilliance across Polytechnic & School
              divisions. Compete onsite in an official 3-hour ICPC-format arena
              hosted by Daffodil Polytechnic Institute & DPI-CPC.
            </motion.p>

            {/* Key Event Highlights Pills */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.24 }}
              className="mt-7 flex flex-wrap items-center justify-center gap-3 text-sm font-semibold"
            >
              <div className="inline-flex items-center gap-2 rounded-2xl border border-purple-200 bg-white/90 px-4 py-2.5 text-slate-800 shadow-sm dark:border-purple-800/60 dark:bg-[#170E30]/90 dark:text-slate-100">
                <Calendar className="h-4 w-4 text-[#D926A9]" />
                <span>{CONTEST_INFO.date}</span>
              </div>
              <div className="inline-flex items-center gap-2 rounded-2xl border border-purple-200 bg-white/90 px-4 py-2.5 text-slate-800 shadow-sm dark:border-purple-800/60 dark:bg-[#170E30]/90 dark:text-slate-100">
                <MapPin className="h-4 w-4 text-[#D926A9]" />
                <span>{CONTEST_INFO.venueTitle}</span>
              </div>
              <div className="inline-flex items-center gap-2 rounded-2xl border border-amber-300/80 bg-gradient-to-r from-amber-50 to-fuchsia-50 px-4 py-2.5 text-[#54089E] shadow-sm dark:border-amber-500/40 dark:from-amber-950/40 dark:to-fuchsia-950/40 dark:text-amber-300">
                <Trophy className="h-4 w-4 text-amber-500" />
                <span>{CONTEST_INFO.prizePool} Prize Pool</span>
              </div>
            </motion.div>

            {/* Countdown Timer */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="mt-8 flex flex-col items-center gap-2"
            >
              <span className="text-xs font-bold uppercase tracking-widest text-slate-500 dark:text-purple-300">
                Countdown to Contest Kickoff
              </span>
              <CountdownTimer />
            </motion.div>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.36 }}
              className="mt-9 flex flex-wrap items-center justify-center gap-4"
            >
              {hasTeam ? (
                <Link
                  href="/dashboard"
                  className="group inline-flex items-center gap-2 rounded-2xl bg-gradient-to-r from-[#54089E] via-[#7E12C4] to-[#D926A9] px-7 py-3.5 text-base font-bold text-white shadow-xl"
                >
                  Go To Dashboard
                  <ArrowRight className="h-4 w-4" />
                </Link>
              ) : (
                <Link
                  href="/register"
                  className="group inline-flex items-center gap-2 rounded-2xl bg-gradient-to-r from-[#54089E] via-[#7E12C4] to-[#D926A9] px-7 py-3.5 text-base font-bold text-white shadow-xl"
                >
                  Register Now
                  <ArrowRight className="h-4 w-4" />
                </Link>
              )}
              <a
                href="#overview"
                className="inline-flex items-center gap-2 rounded-2xl border border-purple-300 bg-white/90 px-6 py-3.5 text-base font-bold text-[#54089E] shadow-sm transition hover:border-[#D926A9] hover:bg-purple-50 dark:border-purple-700 dark:bg-[#160D2E] dark:text-white dark:hover:border-fuchsia-400"
              >
                Competition Overview
              </a>
              <Link
                href="/rules"
                className="inline-flex items-center gap-2 rounded-2xl border border-transparent px-4 py-3.5 text-sm font-bold text-slate-700 transition hover:text-[#D926A9] dark:text-slate-300"
              >
                View Rules →
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Live Announcements Banner */}
      {announcements.length > 0 && (
        <section className="border-b border-purple-200/70 bg-white/80 py-3 dark:border-purple-900/40 dark:bg-[#110824]">
          <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
            <div className="flex items-center gap-2.5 text-xs sm:text-sm">
              <span className="inline-flex items-center gap-1 rounded-lg bg-[#D926A9] px-2.5 py-1 text-[11px] font-bold uppercase text-white">
                <Megaphone className="h-3.5 w-3.5" /> Latest Update
              </span>
              <span className="font-semibold text-slate-900 dark:text-white">
                {announcements[0].title}:
              </span>
              <span className="text-slate-600 dark:text-slate-300">
                {announcements[0].content}
              </span>
            </div>
            <Link
              href="/dashboard"
              className="text-xs font-bold text-[#54089E] hover:text-[#D926A9] dark:text-fuchsia-300"
            >
              All Updates →
            </Link>
          </div>
        </section>
      )}

      {/* 2. STATS SECTION */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
          {[
            {
              label: "Registered Teams",
              value: stats.totalTeams,
              suffix: "+",
              sub: `${stats.verifiedTeams} Verified`,
              icon: Users,
            },
            {
              label: "Prize Pool",
              textValue: "To Be Announced",
              prefix: "BDT ",
              sub: "Cash + Crests",
              icon: Trophy,
            },
            {
              label: "Contest Duration",
              value: 3,
              suffix: " Hours",
              sub: "9:30 AM – 12:30 PM",
              icon: Clock,
            },
            {
              label: "Team Size",
              textValue: "1–3",
              sub: "Members / Team",
              icon: Code2,
            },
            {
              label: "Languages",
              value: 4,
              suffix: " Langs",
              sub: "C, C++, Java, Python",
              icon: Terminal,
            },
            {
              label: "Deadline",
              textValue: "20 Dec",
              sub: "5–20 Dec 2026",
              icon: CalendarCheck,
            },
          ].map((stat, idx) => (
            <motion.div
              key={stat.label}
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              transition={{ delay: idx * 0.05 }}
              className="group relative overflow-hidden rounded-2xl border border-purple-200/80 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:border-[#D926A9]/60 hover:shadow-xl hover:shadow-purple-500/10 dark:border-purple-900/50 dark:bg-[#140B29]"
            >
              <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-purple-100 to-fuchsia-100 text-[#54089E] dark:from-purple-900/60 dark:to-fuchsia-900/50 dark:text-fuchsia-300">
                <stat.icon className="h-5 w-5" />
              </div>
              <div className="text-xl font-extrabold text-slate-900 sm:text-2xl dark:text-white">
                {stat.textValue ? (
                  stat.textValue
                ) : (
                  <AnimatedCounter
                    value={stat.value ?? 0}
                    prefix={stat.prefix}
                    suffix={stat.suffix}
                  />
                )}
              </div>
              <div className="mt-0.5 text-xs font-bold uppercase tracking-wider text-[#54089E] dark:text-fuchsia-300">
                {stat.label}
              </div>
              <div className="mt-1 text-[11px] text-slate-500 dark:text-slate-400">
                {stat.sub}
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* 3. ABOUT EVENT */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid items-center gap-10 rounded-3xl border border-purple-200/80 bg-white p-6 shadow-xl shadow-purple-900/5 sm:p-10 lg:grid-cols-2 dark:border-purple-900/50 dark:bg-[#140B29]">
          <div className="space-y-6">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-purple-100 px-3.5 py-1 text-xs font-bold uppercase tracking-widest text-[#54089E] dark:bg-purple-900/50 dark:text-fuchsia-300">
              About CodeCarnival 1.0
            </span>
            <h2 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
              Where Bangladesh&apos;s Polytechnic & School Coders Compete
            </h2>
            <p className="text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-300">
              CodeCarnival 1.0 is a flagship National Inter Polytechnic
              Programming Contest organized by Daffodil Polytechnic Institute
              and DPI-CPC in collaboration with BTEB, Technical & Madrasah
              Education Board, and the ICT Ministry.
            </p>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-2xl border border-purple-100 bg-purple-50/50 p-4 dark:border-purple-900/40 dark:bg-[#1B1035]">
                <h3 className="font-bold text-[#54089E] dark:text-fuchsia-300">
                  Who Can Participate?
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                  All Diploma-in-Engineering (Polytechnic) students and School
                  students (Class 6–10 / SSC) across Bangladesh in teams of 1–3.
                </p>
              </div>
              <div className="rounded-2xl border border-purple-100 bg-purple-50/50 p-4 dark:border-purple-900/40 dark:bg-[#1B1035]">
                <h3 className="font-bold text-[#54089E] dark:text-fuchsia-300">
                  Core Objectives
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                  Promote algorithmic thinking, ICPC-style problem solving, and
                  industry readiness among technical and young learners.
                </p>
              </div>
            </div>
          </div>
          <div className="relative flex justify-center">
            <div className="relative w-full max-w-xl overflow-hidden rounded-3xl border border-purple-200/80 bg-gradient-to-br from-purple-100/60 to-fuchsia-100/60 p-3 shadow-xl shadow-purple-900/10 dark:border-purple-800/50 dark:from-purple-950/60 dark:to-fuchsia-950/40">
              <div className="relative aspect-[4/3] overflow-hidden rounded-2xl">
                <Image
                  src="/images/about-contest.jpg"
                  alt="Programmers collaborating at CodeCarnival 2027"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover transition-transform duration-500 hover:scale-105"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. WHY PARTICIPATE? */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Benefits"
          title="Why Participate in CodeCarnival?"
          subtitle="Beyond solving algorithmic puzzles, CodeCarnival 1.0 accelerates your engineering journey."
        />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
          {[
            {
              emoji: "🏆",
              title: "Win Prizes",
              desc: "Compete for BDT 80,000 total prize money, championship trophies, and special category awards.",
            },
            {
              emoji: "💼",
              title: "Network",
              desc: "Connect with tech mentors, BTEB leaders, faculty advisors, and industry patrons.",
            },
            {
              emoji: "🧠",
              title: "Improve CP",
              desc: "Test your data structures, algorithms, and debugging speed under real 3-hour ICPC pressure.",
            },
            {
              emoji: "🎓",
              title: "Certificates",
              desc: "Receive official national-level participation & merit certificates valued on CVs.",
            },
            {
              emoji: "🤝",
              title: "Meet Programmers",
              desc: "Collaborate and exchange ideas with hundreds of passionate coders nationwide.",
            },
          ].map((item, idx) => (
            <motion.div
              key={item.title}
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              transition={{ delay: idx * 0.06 }}
              className="rounded-2xl border border-purple-200/80 bg-white p-6 text-center shadow-sm transition hover:-translate-y-1 hover:border-[#D926A9]/60 hover:shadow-lg dark:border-purple-900/50 dark:bg-[#140B29]"
            >
              <div className="mx-auto mb-3 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-purple-100 to-fuchsia-100 text-3xl dark:from-purple-900/50 dark:to-fuchsia-900/40">
                {item.emoji}
              </div>
              <h3 className="font-bold text-slate-900 dark:text-white">
                {item.title}
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                {item.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* 5. CONTEST INFORMATION (ICPC STYLE - FROM REFERENCE OVERVIEW) */}
      <section
        id="overview"
        className="border-y border-purple-200/60 bg-gradient-to-b from-purple-50/70 to-white py-16 dark:border-purple-900/40 dark:from-[#100722] dark:to-[#090514]"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="ICPC-Format Overview"
            title="Contest Information & Event Details"
            subtitle="Everything you need to know about CodeCarnival 1.0 format, platform, venue, and official partners."
          />

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                icon: Calendar,
                label: "Date & Time",
                value: `${CONTEST_INFO.date}`,
                sub: `${CONTEST_INFO.timeRange} (Prize giving at ${CONTEST_INFO.prizeGivingTime})`,
              },
              {
                icon: MapPin,
                label: "Venue",
                value: CONTEST_INFO.venueTitle,
                sub: CONTEST_INFO.venueAddress,
              },
              {
                icon: Clock,
                label: "Contest Duration",
                value: CONTEST_INFO.duration,
                sub: `Contest Window: ${CONTEST_INFO.contestWindow}`,
              },
              {
                icon: Code2,
                label: "Allowed Languages",
                value: CONTEST_INFO.languages.join(", "),
                sub: "English problem statements",
              },
              {
                icon: GraduationCap,
                label: "Categories",
                value: CONTEST_INFO.categories.join(" & "),
                sub: "Separate category awards included",
              },
              {
                icon: Users,
                label: "Team Size",
                value: CONTEST_INFO.teamSize,
                sub: "Optional faculty/teacher coach",
              },
              {
                icon: Globe,
                label: "Contest Mode",
                value: CONTEST_INFO.mode,
                sub: "1 Workstation provided per team",
              },
              {
                icon: Laptop,
                label: "Judge Platform",
                value: CONTEST_INFO.platform,
                sub: "ICPC 20-min wrong submission penalty",
              },
            ].map((card) => (
              <div
                key={card.label}
                className="flex flex-col justify-between rounded-2xl border border-purple-200/80 bg-white p-5 shadow-sm transition hover:border-[#D926A9]/60 dark:border-purple-900/50 dark:bg-[#150C2B]"
              >
                <div className="flex items-start gap-3.5">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#54089E] to-[#D926A9] text-white shadow-md shadow-purple-500/20">
                    <card.icon className="h-5 w-5" />
                  </div>
                  <div>
                    <div className="text-[11px] font-bold uppercase tracking-wider text-[#D926A9]">
                      {card.label}
                    </div>
                    <div className="mt-0.5 font-bold text-slate-900 dark:text-white">
                      {card.value}
                    </div>
                  </div>
                </div>
                <p className="mt-3 border-t border-purple-100 pt-2.5 text-xs text-slate-500 dark:border-purple-900/40 dark:text-slate-400">
                  {card.sub}
                </p>
              </div>
            ))}
          </div>

          {/* Partners Strip from Reference Sheet */}
          <div className="mt-6 grid gap-4 md:grid-cols-2">
            <div className="rounded-2xl border border-purple-200/80 bg-white p-5 dark:border-purple-900/50 dark:bg-[#150C2B]">
              <div className="text-xs font-bold uppercase tracking-wider text-[#54089E] dark:text-fuchsia-300">
                Convener Committee
              </div>
              <p className="mt-1.5 text-sm font-semibold text-slate-800 dark:text-slate-200">
                K.M. Parvez Boby (Convener) &bull; Soma Rani Das (Co-Convener)
              </p>
            </div>
            <div className="rounded-2xl border border-purple-200/80 bg-white p-5 dark:border-purple-900/50 dark:bg-[#150C2B]">
              <div className="text-xs font-bold uppercase tracking-wider text-[#54089E] dark:text-fuchsia-300">
                Official Event Partners
              </div>
              <p className="mt-1.5 text-sm font-semibold text-slate-800 dark:text-slate-200">
                BTEB &bull; Technical & Madrasah Education Board &bull; ICT Ministry
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 6. CATEGORIES */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Divisions"
          title="Competition Categories"
          subtitle="Two dedicated tracks tailored to empower technical polytechnic scholars and emerging school coders."
        />
        <div className="grid gap-6 md:grid-cols-2">
          {/* Polytechnic */}
          <div className="relative overflow-hidden rounded-3xl border border-purple-300/70 bg-gradient-to-br from-white to-purple-50/80 p-8 shadow-lg dark:border-purple-800/60 dark:from-[#160D2E] dark:to-[#1E103D]">
            <div className="mb-4 inline-flex items-center gap-2 rounded-xl bg-[#54089E] px-3.5 py-1.5 text-xs font-bold uppercase tracking-wider text-white">
              <Building2 className="h-4 w-4" /> Category 01
            </div>
            <h3 className="text-2xl font-extrabold text-slate-900 dark:text-white">
              Polytechnic Division
            </h3>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
              Open to all government and private Polytechnic / BTEB Diploma-in-Engineering
              institutes across Bangladesh.
            </p>
            <div className="mt-5 space-y-2.5 text-sm text-slate-700 dark:text-slate-200">
              {[
                "Eligible Institutes: All BTEB-affiliated Polytechnic & Technical Institutes",
                "Team Composition: 1–3 current Diploma students from the same institute",
                "Required Proof: Valid Institute Student ID card at check-in",
                "Awards: Eligible for Top 3 Overall + Best Polytechnic Team Award",
              ].map((pt) => (
                <div key={pt} className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#D926A9]" />
                  <span>{pt}</span>
                </div>
              ))}
            </div>
          </div>

          {/* School */}
          <div className="relative overflow-hidden rounded-3xl border border-fuchsia-300/70 bg-gradient-to-br from-white to-fuchsia-50/70 p-8 shadow-lg dark:border-fuchsia-800/50 dark:from-[#160D2E] dark:to-[#240F38]">
            <div className="mb-4 inline-flex items-center gap-2 rounded-xl bg-[#D926A9] px-3.5 py-1.5 text-xs font-bold uppercase tracking-wider text-white">
              <BookOpen className="h-4 w-4" /> Category 02
            </div>
            <h3 className="text-2xl font-extrabold text-slate-900 dark:text-white">
              School Division
            </h3>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
              Designed for ambitious high-school programmers ready to challenge
              themselves on a national stage.
            </p>
            <div className="mt-5 space-y-2.5 text-sm text-slate-700 dark:text-slate-200">
              {[
                "Eligibility: Students currently enrolled in Class 6 to Class 10 / SSC",
                "Team Composition: 1–3 students from the same school",
                "Required Proof: School ID card or Headmaster authorization letter",
                "Awards: Eligible for Top 3 Overall + Best School Team Award",
              ].map((pt) => (
                <div key={pt} className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#54089E] dark:text-fuchsia-300" />
                  <span>{pt}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 7. REGISTRATION FEES */}
      <section className="border-y border-purple-200/60 bg-purple-50/50 py-16 dark:border-purple-900/40 dark:bg-[#0E071E]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Pricing"
            title="Registration Fees"
            subtitle={`Registration window: ${CONTEST_INFO.registrationWindow}. Choose your squad size below.`}
          />
          <div className="grid gap-6 md:grid-cols-3">
            {FEE_TIERS.map((tier) => (
              <div
                key={tier.members}
                className={`relative flex flex-col justify-between rounded-3xl p-7 transition ${
                  tier.recommended
                    ? "border-2 border-[#D926A9] bg-white shadow-2xl shadow-fuchsia-500/15 md:-translate-y-2 dark:bg-[#190D35]"
                    : "border border-purple-200 bg-white/90 shadow-md dark:border-purple-900/50 dark:bg-[#140B29]"
                }`}
              >
                {tier.recommended && (
                  <span className="absolute -top-3.5 right-6 rounded-full bg-gradient-to-r from-[#54089E] to-[#D926A9] px-4 py-1 text-xs font-bold uppercase tracking-wider text-white shadow-md">
                    Recommended
                  </span>
                )}
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-[#D926A9]">
                    {tier.label}
                  </span>
                  <h3 className="mt-1 text-2xl font-extrabold text-slate-900 dark:text-white">
                    {tier.title}
                  </h3>
                  <div className="mt-4 flex items-baseline gap-1">
                    <span className="text-4xl font-black text-[#54089E] dark:text-fuchsia-300">
                      {tier.feeFormatted}
                    </span>
                    <span className="text-xs text-slate-500">/ team</span>
                  </div>
                  <p className="mt-2 text-xs text-slate-600 dark:text-slate-300">
                    {tier.description}
                  </p>
                  <ul className="mt-6 space-y-2.5 text-sm text-slate-700 dark:text-slate-200">
                    {tier.perks.map((perk) => (
                      <li key={perk} className="flex items-center gap-2">
                        <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-500" />
                        <span>{perk}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <Link
                  href={hasTeam ? "/dashboard" : `/register?size=${tier.members}`}
                  className={`mt-8 block rounded-2xl py-3 text-center text-sm font-bold transition ${
                    tier.recommended
                      ? "bg-gradient-to-r from-[#54089E] to-[#D926A9] text-white shadow-lg shadow-purple-500/25 hover:brightness-110"
                      : "border border-purple-300 text-[#54089E] hover:bg-purple-50 dark:border-purple-700 dark:text-white dark:hover:bg-white/5"
                  }`}
                >
                  Register {tier.title}
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. REGISTRATION PROCESS STEPPER */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="How To Join"
          title="5-Step Registration Process"
          subtitle="Complete your team entry in minutes and track verification in real time."
        />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {[
            {
              step: "01",
              title: "Fill Form",
              desc: "Enter team name, category, and 1–3 member details.",
              icon: FileText,
            },
            {
              step: "02",
              title: "Pay Fee",
              desc: "Send BDT 800 / 1200 / 1500 via bKash, Nagad.",
              icon: CreditCard,
            },
            {
              step: "03",
              title: "Upload Proof",
              desc: "Submit your Transaction ID and payment screenshot.",
              icon: Upload,
            },
            {
              step: "04",
              title: "Verification",
              desc: "Committee verifies payment & assigns official Team ID.",
              icon: ShieldCheck,
            },
            {
              step: "05",
              title: "Confirmation Email",
              desc: "Receive confirmation email & download your Registration Slip.",
              icon: MailCheck,
            },
          ].map((s, idx) => (
            <div
              key={s.step}
              className="relative flex flex-col items-center rounded-2xl border border-purple-200/80 bg-white p-6 text-center shadow-sm dark:border-purple-900/50 dark:bg-[#140B29]"
            >
              <span className="font-mono text-xs font-bold text-[#D926A9]">
                STEP {s.step}
              </span>
              <div className="my-3 flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-[#54089E] to-[#D926A9] text-white shadow-md">
                <s.icon className="h-5 w-5" />
              </div>
              <h3 className="font-bold text-slate-900 dark:text-white">
                {s.title}
              </h3>
              <p className="mt-1.5 text-xs text-slate-600 dark:text-slate-300">
                {s.desc}
              </p>
              {idx < 4 && (
                <ArrowRight className="mt-3 hidden h-4 w-4 text-purple-400 lg:absolute lg:-right-3 lg:top-1/2 lg:mt-0 lg:block lg:-translate-y-1/2" />
              )}
            </div>
          ))}
        </div>

        {/* Live Team Search Directory */}
        <div className="mt-12">
          <TeamSearchBox />
        </div>
      </section>

      {/* 10. PRIZE SECTION */}
      <section className="border-y border-purple-200/60 bg-gradient-to-b from-purple-50/60 to-white py-16 dark:border-purple-900/40 dark:from-[#110824] dark:to-[#090514]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

          <SectionHeading
            eyebrow="Rewards"
            title="Prize Pool & Awards"
            subtitle="Recognizing outstanding performers from Polytechnic and School categories with prizes, trophies, and certificates."
          />


          <div className="grid gap-8 md:grid-cols-2">


            {[
              {
                category: "Polytechnic",
                prizes: [
                  {
                    rank: "1st Place",
                    medal: "🥇",
                    prize: "Prize"
                  },
                  {
                    rank: "2nd Place",
                    medal: "🥈",
                    prize: "Prize"
                  },
                  {
                    rank: "3rd Place",
                    medal: "🥉",
                    prize: "Prize"
                  }
                ]
              },

              {
                category: "School",
                prizes: [
                  {
                    rank: "1st Place",
                    medal: "🥇",
                    prize: "Prize"
                  },
                  {
                    rank: "2nd Place",
                    medal: "🥈",
                    prize: "Prize"
                  },
                  {
                    rank: "3rd Place",
                    medal: "🥉",
                    prize: "Prize"
                  }
                ]
              }

            ].map((category, idx) => (

              <motion.div
                key={category.category}
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once:true }}
                transition={{delay:idx * 0.1}}

                className="rounded-3xl border border-purple-200 bg-white p-7 shadow-xl dark:border-purple-900/50 dark:bg-[#150C2B]"
              >


                <h3 className="mb-6 text-center text-2xl font-black text-[#54089E] dark:text-fuchsia-300">
                  {category.category}
                </h3>



                <div className="space-y-4">


                  {category.prizes.map((p)=>(
                    
                    <div
                      key={p.rank}
                      className="flex items-center justify-between rounded-2xl border border-purple-100 bg-purple-50 px-5 py-4 dark:border-purple-800 dark:bg-[#1C1138]"
                    >


                      <div className="flex items-center gap-4">

                        <span className="text-3xl">
                          {p.medal}
                        </span>


                        <div>
                          <p className="font-bold text-slate-900 dark:text-white">
                            {p.rank}
                          </p>

                          <p className="text-sm text-slate-500 dark:text-slate-400">
                            Winner Award
                          </p>
                        </div>

                      </div>



                      <span className="text-lg font-black text-[#D926A9]">
                        {p.prize}
                      </span>


                    </div>

                  ))}


                </div>


              </motion.div>


            ))}


          </div>


        </div>
      </section>

      {/* 11. CONTEST SCHEDULE TIMELINE */}
      <section
        id="schedule"
        className="mx-auto max-w-5xl px-4 py-16 sm:px-6 lg:px-8"
      >
        <SectionHeading
          eyebrow="9 January 2027"
          title="Contest Day Schedule"
          subtitle="71 Auditorium, Daffodil Plaza • Please arrive by 8:00 AM for team verification and seating."
        />
        <div className="relative space-y-4 before:absolute before:left-6 before:top-4 before:h-[calc(100%-32px)] before:w-0.5 before:bg-gradient-to-b before:from-[#D926A9] before:to-[#54089E] sm:before:left-1/2">
          {CONTEST_SCHEDULE.map((item, idx) => (
            <div
              key={item.title}
              className={`relative flex items-center justify-between gap-6 sm:justify-normal ${
                idx % 2 === 0 ? "sm:flex-row" : "sm:flex-row-reverse"
              }`}
            >
              <div className="ml-12 w-full rounded-2xl border border-purple-200/80 bg-white p-5 shadow-sm transition hover:border-[#D926A9] sm:ml-0 sm:w-[calc(50%-28px)] dark:border-purple-900/50 dark:bg-[#140B29]">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-mono text-xs font-bold text-[#D926A9]">
                    {item.time}
                  </span>
                  <span
                    className={`rounded-md px-2 py-0.5 text-[10px] font-bold uppercase ${
                      item.highlight
                        ? "bg-gradient-to-r from-[#54089E] to-[#D926A9] text-white"
                        : "bg-purple-100 text-[#54089E] dark:bg-purple-900/50 dark:text-purple-200"
                    }`}
                  >
                    {item.tag}
                  </span>
                </div>
                <h3 className="mt-1.5 font-bold text-slate-900 dark:text-white">
                  {item.title}
                </h3>
                <p className="mt-1 text-xs text-slate-600 dark:text-slate-300">
                  {item.description}
                </p>
              </div>
              <div className="absolute left-6 flex h-4 w-4 -translate-x-1/2 items-center justify-center rounded-full border-2 border-white bg-[#D926A9] shadow sm:left-1/2 dark:border-[#090514]" />
            </div>
          ))}
        </div>
      </section>

      {/* 12. RULES & REGULATIONS */}
      <section
        id="rules"
        className="border-y border-purple-200/60 bg-purple-50/40 py-16 dark:border-purple-900/40 dark:bg-[#0D061C]"
      >
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Fair Play"
            title="Rules & Regulations"
            subtitle="Strict adherence to ICPC-standard conduct ensures an exciting and fair competition for all teams."
          />
          <RulesAccordion />
        </div>
      </section>

      {/* 13. FAQ */}
      <section id="faq" className="mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Answers"
          title="Frequently Asked Questions"
          subtitle="Quick answers on eligibility, registration, laptops, judging platform, and certificates."
        />
        <FaqAccordion faqs={faqs} />
        <div className="mt-6 text-center">
          <Link
            href="/faqs"
            className="text-sm font-bold text-[#54089E] hover:text-[#D926A9] dark:text-fuchsia-300"
          >
            Search All FAQs →
          </Link>
        </div>
      </section>


      {/* 14. SPONSORS */}
      <section
        id="sponsors"
        className="border-y border-purple-200/60 bg-purple-50/50 py-16 dark:border-purple-900/40 dark:bg-[#0F0720]"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

          <SectionHeading
            eyebrow="Patrons & Partners"
            title="Sponsors & Event Partners"
            subtitle="Proudly supported by national education boards, ministry patrons, and technology communities."
          />


          <div className="space-y-8">

            {sponsorTiers.map((tier) => {

              const items = sponsors.filter(
                (s) => s.tier === tier
              );


              if(items.length === 0)
                return null;


              return (

                <div key={tier}>


                  <h3 className="mb-4 text-center text-xs font-bold uppercase tracking-widest text-[#D926A9]">

                    {tier}

                    {
                      tier === "Gold" ||
                      tier === "Silver" ||
                      tier === "Bronze"
                      ?
                      " Sponsors"
                      :
                      " Partners"
                    }

                  </h3>



                  <div className="flex flex-wrap justify-center gap-5">


                    {items.map((sp)=>(


                      <a

                        key={sp.id}

                        href={
                          sp.website || "#sponsors"
                        }

                        target={
                          sp.website
                          ?
                          "_blank"
                          :
                          undefined
                        }

                        rel="noreferrer"


                        className="
                        flex
                        min-w-[220px]
                        max-w-xs
                        flex-1
                        flex-col
                        items-center
                        rounded-2xl
                        border
                        border-purple-200/80
                        bg-white
                        p-5
                        text-center
                        shadow-sm
                        transition
                        hover:-translate-y-1
                        hover:border-[#D926A9]
                        dark:border-purple-900/50
                        dark:bg-[#160D2E]
                        "


                      >



                        {/* LOGO */}

                        <div
                          className="
                          relative
                          mb-4
                          h-32
                          w-full
                          overflow-hidden
                          rounded-2xl
                          bg-white
                          "
                        >

                          {
                            sp.logoUrl
                            ?

                            <Image

                                src={sp.logoUrl}
                                alt={sp.name}
                                fill
                                className="
                                object-contain
                                p-3
                                "
                            />


                            :

                            <div
                              className="
                              rounded-xl
                              bg-gradient-to-r
                              from-[#54089E]
                              to-[#D926A9]
                              px-4
                              py-2
                              font-mono
                              text-sm
                              font-black
                              text-white
                              "
                            >

                              {sp.logoText || sp.name}

                            </div>

                          }


                        </div>





                        {/* NAME */}

                        <div
                          className="
                          text-sm
                          font-bold
                          text-slate-900
                          dark:text-white
                          "
                        >

                          {sp.name}

                        </div>





                        {/* DESCRIPTION */}

                        {
                          sp.description && (

                            <div
                              className="
                              mt-2
                              text-xs
                              text-slate-500
                              dark:text-slate-400
                              "
                            >

                              {sp.description}

                            </div>

                          )
                        }



                      </a>


                    ))}


                  </div>


                </div>


              );

            })}


          </div>


        </div>

      </section>

      {/* 15. ORGANIZING COMMITTEE */}
      <section
        id="committee"
        className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8"
      >
        <SectionHeading
          eyebrow="Leadership"
          title="Organizing Committee"
          subtitle="Dedicated educators and student leaders from Daffodil Polytechnic Institute & DPI-CPC."
        />

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {FACULTY_COMMITTEE.map((member) => (
            <div
              key={member.email}
              className="flex flex-col justify-between rounded-2xl border border-purple-200/80 bg-white p-5 shadow-sm transition hover:border-[#D926A9] dark:border-purple-900/50 dark:bg-[#140B29]"
            >
              <div>
                <div className="flex items-center gap-3.5">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-[#54089E] to-[#D926A9] font-bold text-white shadow">
                    {member.initials}
                  </div>
                  <div>
                    <span className="text-[11px] font-bold uppercase tracking-wider text-[#D926A9]">
                      {member.role}
                    </span>
                    <h3 className="font-bold text-slate-900 dark:text-white">
                      {member.name}
                    </h3>
                  </div>
                </div>
                <p className="mt-3 text-xs text-slate-600 dark:text-slate-300">
                  {member.designation}
                </p>
              </div>
              <div className="mt-4 space-y-1.5 border-t border-purple-100 pt-3 text-xs text-slate-600 dark:border-purple-900/40 dark:text-slate-300">
                <div className="flex items-center gap-2">
                  <Phone className="h-3.5 w-3.5 text-[#54089E] dark:text-fuchsia-300" />
                  <span>{member.phone}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Mail className="h-3.5 w-3.5 text-[#54089E] dark:text-fuchsia-300" />
                  <span className="truncate">{member.email}</span>
                </div>
                <a
                  href={member.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 pt-1 font-semibold text-[#54089E] hover:text-[#D926A9] dark:text-fuchsia-300"
                >
                  <ExternalLink className="h-3.5 w-3.5" /> LinkedIn Profile
                </a>
              </div>
            </div>
          ))}
        </div>

        <h3 className="mb-4 mt-10 text-center text-sm font-bold uppercase tracking-widest text-[#54089E] dark:text-fuchsia-300">
          DPI-CPC Student Organizing Leads
        </h3>
        <div className="grid gap-5 sm:grid-cols-3">
          {STUDENT_COMMITTEE.map((member) => (
            <div
              key={member.email}
              className="flex flex-col justify-between rounded-2xl border border-purple-200/80 bg-white p-5 shadow-sm transition hover:border-[#D926A9] dark:border-purple-900/50 dark:bg-[#140B29]"
            >
              <div className="flex items-center gap-3.5">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-purple-100 font-bold text-[#54089E] dark:bg-purple-900/50 dark:text-fuchsia-300">
                  {member.initials}
                </div>
                <div>
                  <div className="text-[11px] font-bold uppercase text-[#D926A9]">
                    {member.role}
                  </div>
                  <h4 className="font-bold text-slate-900 dark:text-white">
                    {member.name}
                  </h4>
                </div>
              </div>
              <p className="mt-2.5 text-xs text-slate-500 dark:text-slate-400">
                {member.designation}
              </p>
              <div className="mt-3 space-y-1 border-t border-purple-100 pt-2.5 text-xs text-slate-600 dark:border-purple-900/40 dark:text-slate-300">
                <div className="flex items-center gap-2">
                  <Phone className="h-3.5 w-3.5 text-[#D926A9]" />
                  <span>{member.phone}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Mail className="h-3.5 w-3.5 text-[#D926A9]" />
                  <span className="truncate">{member.email}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 16. CONTACT & GOOGLE MAP */}
      <section
        id="contact"
        className="overflow-hidden border-t border-purple-200/60 bg-purple-50/40 py-16 dark:border-purple-900/40 dark:bg-[#0C061B]"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

          <SectionHeading
            eyebrow="Reach Out"
            title="Contact & Venue Map"
            subtitle="Have questions about registration, institutional squads, or sponsorship? Get in touch."
          />


          <div className="grid min-w-0 gap-6 lg:grid-cols-2">


            {/* CONTACT INFO */}
            <div className="grid min-w-0 gap-4 sm:grid-cols-2">


              {/* Phone */}
              <div className="min-w-0 rounded-2xl border border-purple-200/80 bg-white p-5 shadow-sm dark:border-purple-900/50 dark:bg-[#140B29]">

                <Phone className="h-6 w-6 text-[#D926A9]" />

                <h3 className="mt-3 font-bold text-slate-900 dark:text-white">
                  Phone Helpline
                </h3>


                <p className="mt-1 break-all text-xs text-slate-600 dark:text-slate-300">
                  +88 01609277637 (Nahid, DPI-CPC)
                </p>

                <p className="break-all text-xs text-slate-600 dark:text-slate-300">
                  +88 01833102819 (Soma Rani Das)
                </p>

              </div>





              {/* Email */}
              <div className="min-w-0 rounded-2xl border border-purple-200/80 bg-white p-5 shadow-sm dark:border-purple-900/50 dark:bg-[#140B29]">

                <Mail className="h-6 w-6 text-[#D926A9]" />


                <h3 className="mt-3 font-bold text-slate-900 dark:text-white">
                  Official Emails
                </h3>


                <p className="mt-1 break-all text-xs text-slate-600 dark:text-slate-300">
                  head.computer@dpi.ac
                </p>


                <p className="break-all text-xs text-slate-600 dark:text-slate-300">
                  boby.bd@daffodil.group
                </p>


              </div>







              {/* Social */}
              <div className="min-w-0 rounded-2xl border border-purple-200/80 bg-white p-5 shadow-sm sm:col-span-2 dark:border-purple-900/50 dark:bg-[#140B29]">


                <h3 className="font-bold text-slate-900 dark:text-white">
                  Official Facebook Pages
                </h3>



                <div className="mt-3 grid min-w-0 gap-2.5 sm:grid-cols-2">


                  {SOCIAL_LINKS.map((s)=>(
                    
                    <a
                      key={s.url}
                      href={s.url}
                      target="_blank"
                      rel="noreferrer"

                      className="
                      flex
                      min-w-0
                      items-center
                      justify-between
                      rounded-xl
                      border
                      border-purple-100
                      bg-purple-50/50
                      px-3.5
                      py-2.5
                      text-xs
                      font-semibold
                      text-[#54089E]
                      transition
                      hover:border-[#D926A9]
                      dark:border-purple-900/40
                      dark:bg-[#1B1035]
                      dark:text-fuchsia-300
                      "
                    >

                      <span className="truncate pr-2">
                        {s.name}
                      </span>


                      <ExternalLink className="h-3.5 w-3.5 shrink-0" />


                    </a>

                  ))}


                </div>





                <div className="mt-4">

                  <Link
                    href="/contact"
                    className="
                    inline-flex
                    items-center
                    gap-2
                    rounded-xl
                    bg-gradient-to-r
                    from-[#54089E]
                    to-[#D926A9]
                    px-5
                    py-2.5
                    text-xs
                    font-bold
                    text-white
                    shadow
                    "
                  >

                    Send Direct Message →

                  </Link>

                </div>


              </div>



            </div>








            {/* MAP */}

            <div
              className="
              min-w-0
              overflow-hidden
              rounded-3xl
              border
              border-purple-200/80
              bg-white
              shadow-sm
              dark:border-purple-900/50
              dark:bg-[#140B29]
              "
            >

              <iframe

                title="Daffodil Plaza 71 Auditorium Google Map"

                src="https://maps.google.com/maps?q=Daffodil+Plaza+Sobhanbag+Dhaka&t=&z=16&ie=UTF8&iwloc=&output=embed"

                className="
                h-72
                min-w-0
                w-full
                border-0
                lg:h-full
                lg:min-h-[300px]
                "

                loading="lazy"

                referrerPolicy="no-referrer-when-downgrade"

              />


            </div>



          </div>

        </div>

      </section>
    </div>
  );
}
