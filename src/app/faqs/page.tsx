import React from "react";
import Link from "next/link";
import { db } from "@/db";
import { faqs } from "@/db/schema";
import { ensureSeeded } from "@/lib/seed";
import { asc } from "drizzle-orm";
import { FaqAccordion, FaqItem } from "@/components/FaqAccordion";
import { HelpCircle } from "lucide-react";

export const dynamic = "force-dynamic";

export default async function FaqsPage() {

  let list: FaqItem[] = [];

  try {

    await ensureSeeded();


    list = await db
      .select({
        id: faqs.id,
        question: faqs.question,
        answer: faqs.answer,
        category: faqs.category,
      })
      .from(faqs)
      .orderBy(
        asc(faqs.displayOrder),
        asc(faqs.id)
      ) as FaqItem[];


  } catch (err) {

    console.error(
      "FAQs load error:",
      err
    );

  }



  return (

    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">


      <div className="mb-10 text-center">

        <span className="inline-flex items-center gap-1.5 rounded-full bg-purple-100 px-3.5 py-1 text-xs font-bold uppercase tracking-widest text-[#54089E] dark:bg-purple-900/50 dark:text-fuchsia-300">

          <HelpCircle className="h-3.5 w-3.5 text-[#D926A9]" />

          Help Center

        </span>


        <h1 className="mt-3 text-3xl font-extrabold text-slate-900 sm:text-4xl dark:text-white">

          Frequently Asked Questions

        </h1>


        <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">

          Search or filter answers about CodeCarnival 1.0 registration, rules,
          and logistics.

        </p>


      </div>



      <FaqAccordion
        faqs={list}
        searchable
      />




      <div className="mt-10 rounded-3xl border border-purple-200 bg-white p-6 text-center shadow-sm dark:border-purple-900/50 dark:bg-[#140B29]">


        <p className="text-sm font-semibold text-slate-700 dark:text-slate-200">

          Still have a question that isn&apos;t listed here?

        </p>


        <Link

          href="/contact"

          className="mt-3 inline-block rounded-xl bg-gradient-to-r from-[#54089E] to-[#D926A9] px-6 py-2.5 text-xs font-bold text-white"

        >

          Contact Organizing Committee

        </Link>


      </div>



    </div>

  );

}