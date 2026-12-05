import React from "react";
import Link from "next/link";
import { BrandLogo } from "./BrandLogo";
import { CONTEST_INFO, SOCIAL_LINKS } from "@/lib/contest-data";
import { Calendar, MapPin, Mail, Phone, ExternalLink } from "lucide-react";

export function Footer() {
  return (
    <footer className="no-print overflow-hidden border-t border-purple-200/70 bg-gradient-to-b from-purple-50/60 to-white dark:border-purple-900/40 dark:from-[#0C061B] dark:to-[#070312]">

      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">

        <div className="grid min-w-0 gap-10 md:grid-cols-2 lg:grid-cols-4">


          {/* Brand */}
          <div className="min-w-0 space-y-4">

            <BrandLogo size="md" />


            <p className="break-words text-sm leading-relaxed text-slate-600 dark:text-slate-300">

              {CONTEST_INFO.edition} — {CONTEST_INFO.tagline}. Hosted by{" "}

              <span className="font-semibold text-[#54089E] dark:text-fuchsia-300">
                Daffodil Polytechnic Institute
              </span>

              {" "} & {" "}

              <span className="font-semibold text-[#54089E] dark:text-fuchsia-300">
                DPI-CPC
              </span>

              .

            </p>



            <div className="space-y-1.5 text-xs text-slate-500 dark:text-slate-400">


              <div className="flex min-w-0 items-center gap-2">

                <Calendar className="h-3.5 w-3.5 shrink-0 text-[#D926A9]" />

                <span className="break-words">
                  {CONTEST_INFO.date} ({CONTEST_INFO.timeRange})
                </span>

              </div>




              <div className="flex min-w-0 items-start gap-2">

                <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#D926A9]" />

                <span className="break-words">
                  {CONTEST_INFO.venueTitle}, {CONTEST_INFO.venueAddress}
                </span>

              </div>


            </div>


          </div>






          {/* Quick Links */}
          <div className="min-w-0">

            <h3 className="text-sm font-bold uppercase tracking-wider text-[#54089E] dark:text-fuchsia-300">
              Quick Links
            </h3>


            <ul className="mt-4 space-y-2.5 text-sm text-slate-600 dark:text-slate-300">

              {[
                { label:"Home & Overview", href:"/#overview" },
                { label:"Register Team", href:"/register" },
                { label:"Contest Schedule", href:"/schedule" },
                { label:"Rules & Regulations", href:"/rules" },
                { label:"FAQs", href:"/faqs" },
                { label:"Participant Dashboard", href:"/dashboard" },
                { label:"Admin Portal", href:"/admin" },
              ].map((link)=>(
                
                <li key={link.label}>

                  <Link
                    href={link.href}
                    className="transition hover:text-[#D926A9]"
                  >
                    {link.label}
                  </Link>

                </li>

              ))}

            </ul>

          </div>








          {/* Partners & Sponsors */}
          <div className="min-w-0">

            <h3 className="text-sm font-bold uppercase tracking-wider text-[#54089E] dark:text-fuchsia-300">
              Sponsors & Partners
            </h3>


            <ul className="mt-4 space-y-2.5 text-sm text-slate-600 dark:text-slate-300">

              <li>BTEB — Technical Education Board</li>

              <li>
                Technical & Madrasah Education Board
              </li>

              <li>
                ICT Ministry Bangladesh
              </li>

              <li>
                Daffodil Polytechnic Institute
              </li>

              <li>
                DPI-CPC Programming Club
              </li>


              <li className="pt-1">

                <Link
                  href="/sponsors"
                  className="font-semibold text-[#54089E] hover:text-[#D926A9] dark:text-fuchsia-300"
                >
                  View All Sponsors →
                </Link>

              </li>

            </ul>


          </div>









          {/* Social & Legal */}
          <div className="min-w-0">


            <h3 className="text-sm font-bold uppercase tracking-wider text-[#54089E] dark:text-fuchsia-300">
              Connect & Support
            </h3>



            <div className="mt-4 space-y-3 text-sm text-slate-600 dark:text-slate-300">


              <div className="flex min-w-0 items-center gap-2">

                <Phone className="h-4 w-4 shrink-0 text-[#D926A9]" />

                <span className="break-all">
                  +88 01609277637 (DPI-CPC)
                </span>

              </div>





              <div className="flex min-w-0 items-center gap-2">

                <Mail className="h-4 w-4 shrink-0 text-[#D926A9]" />

                <span className="break-all">
                  head.computer@dpi.ac
                </span>

              </div>






              <div className="space-y-2 pt-2">


                {SOCIAL_LINKS.map((s)=>(

                  <a
                    key={s.name}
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
                    border-purple-200/70
                    bg-white
                    px-3
                    py-2
                    text-xs
                    font-medium
                    text-slate-700
                    transition
                    hover:border-[#D926A9]
                    hover:text-[#54089E]
                    dark:border-purple-900/50
                    dark:bg-[#160D2E]
                    dark:text-slate-200
                    "
                  >

                    <span className="truncate pr-2">
                      {s.name}
                    </span>


                    <ExternalLink className="h-3.5 w-3.5 shrink-0 text-[#D926A9]" />


                  </a>


                ))}


              </div>


            </div>


          </div>



        </div>







        {/* Bottom */}
        <div className="mt-12 flex flex-col items-center justify-between gap-4 overflow-hidden border-t border-purple-200/60 pt-6 text-center text-xs text-slate-500 sm:flex-row sm:text-left dark:border-purple-900/40 dark:text-slate-400">


          <p className="break-words">

            © {new Date().getFullYear()} CodeCarnival 1.0 • Daffodil Polytechnic Institute & DPI-CPC. All rights reserved.

          </p>





          <p className="break-words">

            Developed by{" "}

            <a
              href="https://github.com/Afnan-Rafid"
              target="_blank"
              rel="noreferrer"
              className="font-semibold text-[#54089E] transition hover:text-[#D926A9] dark:text-fuchsia-300"
            >
              Afnan-Rafid
            </a>

          </p>





          <div className="flex flex-wrap justify-center gap-5">

            <Link href="/privacy" className="hover:text-[#D926A9]">
              Privacy Policy
            </Link>

            <Link href="/terms" className="hover:text-[#D926A9]">
              Terms & Conditions
            </Link>

            <Link href="/contact" className="hover:text-[#D926A9]">
              Contact
            </Link>


          </div>



        </div>



      </div>


    </footer>
  );
}