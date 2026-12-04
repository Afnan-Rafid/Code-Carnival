import React from "react";
import { db } from "@/db";
import { announcements, faqs, sponsors, teams } from "@/db/schema";
// import { ensureSeeded } from "@/lib/seed";
import { asc, count, desc, eq, sql } from "drizzle-orm";
import { LandingSections } from "@/components/LandingSections";

export const dynamic = "force-dynamic";

export default async function HomePage() {

  let stats = {
    totalTeams: 0,
    verifiedTeams: 0,
    polytechnicTeams: 0,
    schoolTeams: 0,
    totalParticipants: 0,
  };


  let sponsorList: Array<{
    id: string;
    name: string;
    tier: string;
    website: string | null;
    description: string | null;
    logoText: string | null;
  }> = [];



  let faqList: Array<{
    id: string;
    question: string;
    answer: string;
    category: string;
  }> = [];



  let announcementList: Array<{
    id: string;
    title: string;
    content: string;
    type: string;
    createdAt: Date;
  }> = [];




  // try {
  //   await ensureSeeded();

  //   const [{ value: totalTeams }] = await db
  //     .select({ value: count() })
  //     .from(teams);

  //   const [{ value: verifiedTeams }] = await db
  //     .select({ value: count() })
  //     .from(teams)
  //     .where(eq(teams.registrationStatus, "accepted"));

  //   const [{ value: polytechnicTeams }] = await db
  //     .select({ value: count() })
  //     .from(teams)
  //     .where(eq(teams.category, "Polytechnic"));

  //   const [{ value: schoolTeams }] = await db
  //     .select({ value: count() })
  //     .from(teams)
  //     .where(eq(teams.category, "School"));

  //   const [{ value: totalMembers }] = await db
  //     .select({
  //       value: sql<number>`coalesce(sum(${teams.memberCount}), 0)`
  //     })
  //     .from(teams);


  //   stats = {
  //     totalTeams,
  //     verifiedTeams,
  //     polytechnicTeams,
  //     schoolTeams,
  //     totalParticipants: Number(totalMembers) || 0,
  //   };


  //   sponsorList = await db
  //     .select({
  //       id: sponsors.id,
  //       name: sponsors.name,
  //       tier: sponsors.tier,
  //       website: sponsors.website,
  //       description: sponsors.description,
  //       logoText: sponsors.logoText,
  //     })
  //     .from(sponsors)
  //     .orderBy(
  //       asc(sponsors.displayOrder),
  //       asc(sponsors.id)
  //     );



  //   faqList = await db
  //     .select({
  //       id: faqs.id,
  //       question: faqs.question,
  //       answer: faqs.answer,
  //       category: faqs.category,
  //     })
  //     .from(faqs)
  //     .orderBy(
  //       asc(faqs.displayOrder),
  //       asc(faqs.id)
  //     );



  //   announcementList = await db
  //     .select({
  //       id: announcements.id,
  //       title: announcements.title,
  //       content: announcements.content,
  //       type: announcements.type,
  //       createdAt: announcements.createdAt,
  //     })
  //     .from(announcements)
  //     .where(
  //       eq(announcements.isPublished, true)
  //     )
  //     .orderBy(
  //       desc(announcements.createdAt)
  //     )
  //     .limit(5);



  // } catch (err) {

  //   console.error(
  //     "Home page DB load error:",
  //     err
  //   );

  // }



  return (

    <LandingSections

      stats={stats}

      sponsors={sponsorList}

      faqs={faqList}

      announcements={announcementList}

    />

  );

}