import { db } from "@/db";
import {
  announcements,
  faqs,
  sponsors,
} from "@/db/schema";
import { count } from "drizzle-orm";


let seedPromise: Promise<void> | null = null;


export async function ensureSeeded() {

  if (seedPromise) return seedPromise;


  seedPromise = runSeed().catch((err) => {

    seedPromise = null;

    console.error(
      "Seed error:",
      err
    );

  });


  return seedPromise;

}



async function runSeed() {


  // Sponsors Seed

  const [{ value: sponsorCount }] =
    await db
      .select({
        value: count()
      })
      .from(sponsors);



  if (sponsorCount === 0) {

    await db
      .insert(sponsors)
      .values([

        {
          name:
            "BTEB — Bangladesh Technical Education Board",

          tier:
            "Academic",

          website:
            "https://bteb.gov.bd",

          description:
            "Official Technical Education Partner",

          logoText:
            "BTEB",

          displayOrder:
            1,
        },


        {
          name:
            "Technical and Madrasah Education Board",

          tier:
            "Academic",

          website:
            "https://tmed.gov.bd",

          description:
            "National Education Division Partner",

          logoText:
            "TMED",

          displayOrder:
            2,
        },


        {
          name:
            "ICT Division — Bangladesh",

          tier:
            "Gold",

          website:
            "https://ictd.gov.bd",

          description:
            "National Digital Innovation Patron",

          logoText:
            "ICT Division",

          displayOrder:
            3,
        },


        {
          name:
            "Daffodil Polytechnic Institute",

          tier:
            "Gold",

          website:
            "https://dpi.ac",

          description:
            "Host & Institutional Patron",

          logoText:
            "DPI",

          displayOrder:
            4,
        },


        {
          name:
            "DPI-CPC",

          tier:
            "Community",

          website:
            "https://www.facebook.com/dpicpc",

          description:
            "Daffodil Polytechnic Computer & Programming Club",

          logoText:
            "DPI-CPC",

          displayOrder:
            5,
        },


        {
          name:
            "Daffodil Group",

          tier:
            "Silver",

          website:
            "https://daffodil.group",

          description:
            "Venue & Logistics Partner",

          logoText:
            "Daffodil Group",

          displayOrder:
            6,
        },


      ]);

  }





  // FAQ Seed

  const [{ value: faqCount }] =
    await db
      .select({
        value: count()
      })
      .from(faqs);



  if (faqCount === 0) {

    await db
      .insert(faqs)
      .values([


        {
          question:
            "Can school students participate in CodeCarnival 1.0?",

          answer:
            "Yes! CodeCarnival 1.0 has dedicated categories for Polytechnic and School students.",

          category:
            "Eligibility",

          displayOrder:
            1,
        },


        {
          question:
            "How many members can be in a team?",

          answer:
            "Each team can have 1, 2, or 3 members from the same institution.",

          category:
            "Registration",

          displayOrder:
            2,
        },


        {
          question:
            "Can team members be changed after registration?",

          answer:
            "Yes, changes are allowed before the registration deadline.",

          category:
            "Registration",

          displayOrder:
            3,
        },


        {
          question:
            "Are registration fees refundable?",

          answer:
            "Registration fees are non-refundable after payment verification.",

          category:
            "Payment",

          displayOrder:
            4,
        },


        {
          question:
            "Can participants bring personal laptops?",

          answer:
            "No. Contest workstations will be provided by the organizer.",

          category:
            "Contest Rules",

          displayOrder:
            5,
        },


        {
          question:
            "Will internet be available during contest?",

          answer:
            "Public internet access will not be available during the contest.",

          category:
            "Contest Rules",

          displayOrder:
            6,
        },


        {
          question:
            "Which judge system will be used?",

          answer:
            "The contest will use an ICPC-style local judge system.",

          category:
            "Technical",

          displayOrder:
            7,
        },


        {
          question:
            "Will participants receive certificates?",

          answer:
            "Yes, all verified participants will receive certificates.",

          category:
            "Prizes",

          displayOrder:
            8,
        },


      ]);

  }





  // Announcement Seed


  const [{ value: announcementCount }] =
    await db
      .select({
        value: count()
      })
      .from(announcements);



  if (announcementCount === 0) {


    await db
      .insert(announcements)
      .values([


        {
          title:
            "Registration Open: CodeCarnival 1.0",

          content:
            "Online registration is now open. Register your team before the deadline.",

          type:
            "important",

          isPublished:
            true,
        },


        {
          title:
            "Official Languages & IDE Setup Confirmed",

          content:
            "Contest workstations will support C++, Java and Python.",

          type:
            "info",

          isPublished:
            true,
        },


        {
          title:
            "Contest Reporting Time",

          content:
            "All teams must report before the scheduled contest time.",

          type:
            "schedule",

          isPublished:
            true,
        },


      ]);

  }


}