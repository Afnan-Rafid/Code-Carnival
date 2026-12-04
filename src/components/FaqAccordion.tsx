"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, HelpCircle, Search } from "lucide-react";

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
  category: string;
}


export function FaqAccordion({
  faqs,
  searchable = false,
}: {
  faqs: FaqItem[];
  searchable?: boolean;
}) {

  const [openId, setOpenId] = useState<string | null>(
    faqs[0]?.id ?? null
  );

  const [query, setQuery] = useState("");

  const [cat, setCat] = useState("All");


  const categories = [
    "All",
    ...Array.from(new Set(faqs.map((f) => f.category))),
  ];



  const filtered = faqs.filter((f) => {

    const matchCat =
      cat === "All" || f.category === cat;


    const matchQ =
      !query.trim() ||
      f.question
        .toLowerCase()
        .includes(query.toLowerCase()) ||
      f.answer
        .toLowerCase()
        .includes(query.toLowerCase());


    return matchCat && matchQ;

  });



  return (

    <div className="space-y-5">


      {searchable && (

        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">


          <div className="relative flex-1">

            <Search
              className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
            />


            <input

              type="text"

              value={query}

              onChange={(e) =>
                setQuery(e.target.value)
              }

              placeholder="Search questions (e.g., laptop, refund, school, certificate)..."

              className="w-full rounded-xl border border-purple-200 bg-white py-2.5 pl-10 pr-4 text-sm outline-none focus:border-[#D926A9] dark:border-purple-900/60 dark:bg-[#160D2E] dark:text-white"

            />


          </div>



          <div className="flex flex-wrap gap-1.5">


            {categories.map((c) => (

              <button

                key={c}

                type="button"

                onClick={() =>
                  setCat(c)
                }

                className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                  cat === c
                    ? "bg-[#54089E] text-white"
                    : "bg-purple-100/70 text-slate-700 hover:bg-purple-200 dark:bg-purple-900/30 dark:text-slate-300"
                }`}

              >

                {c}

              </button>

            ))}


          </div>


        </div>

      )}



      <div className="space-y-3">


        {filtered.length === 0 ? (


          <div className="rounded-2xl border border-dashed border-purple-300 p-8 text-center text-sm text-slate-500 dark:border-purple-800 dark:text-slate-400">

            No matching questions found. Try another keyword or contact us directly.

          </div>


        ) : (


          filtered.map((faq) => {


            const isOpen =
              openId === faq.id;



            return (


              <div

                key={faq.id}

                className={`overflow-hidden rounded-2xl border transition-all ${
                  isOpen
                    ? "border-[#D926A9]/50 bg-white shadow-lg shadow-purple-500/5 dark:border-fuchsia-500/40 dark:bg-[#160D2E]"
                    : "border-purple-200/70 bg-white/80 hover:border-purple-300 dark:border-purple-900/50 dark:bg-[#120A24]/80"
                }`}

              >



                <button

                  type="button"

                  onClick={() =>
                    setOpenId(
                      isOpen ? null : faq.id
                    )
                  }

                  className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"

                >



                  <div className="flex items-center gap-3">


                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-fuchsia-100 text-[#D926A9] dark:bg-fuchsia-950/60 dark:text-fuchsia-300">

                      <HelpCircle className="h-4 w-4" />

                    </span>



                    <div>


                      <span className="font-semibold text-slate-900 dark:text-white">

                        {faq.question}

                      </span>



                      <span className="ml-2 hidden rounded-md bg-purple-100 px-2 py-0.5 text-[10px] font-bold uppercase text-[#54089E] sm:inline-block dark:bg-purple-900/50 dark:text-purple-200">

                        {faq.category}

                      </span>



                    </div>


                  </div>




                  <ChevronDown

                    className={`h-5 w-5 shrink-0 text-[#54089E] transition-transform duration-200 dark:text-fuchsia-300 ${
                      isOpen
                        ? "rotate-180"
                        : ""
                    }`}

                  />


                </button>





                <AnimatePresence initial={false}>


                  {isOpen && (


                    <motion.div

                      initial={{
                        height: 0,
                        opacity: 0,
                      }}

                      animate={{
                        height: "auto",
                        opacity: 1,
                      }}

                      exit={{
                        height: 0,
                        opacity: 0,
                      }}

                      transition={{
                        duration: 0.22,
                      }}

                      className="overflow-hidden"

                    >


                      <div className="border-t border-purple-100 px-5 py-4 text-sm leading-relaxed text-slate-600 dark:border-purple-900/40 dark:text-slate-300">


                        {faq.answer}


                      </div>


                    </motion.div>


                  )}


                </AnimatePresence>



              </div>


            );


          })


        )}


      </div>


    </div>

  );

}