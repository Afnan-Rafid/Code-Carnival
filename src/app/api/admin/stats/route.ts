import { getSession } from "@/lib/auth";
import { NextRequest, NextResponse } from "next/server";
import { db } from "@/db";
import {
  announcements,
  teams,
  profiles,
} from "@/db/schema";
import {
  count,
  desc,
  eq,
  ilike,
  or,
  sql,
} from "drizzle-orm";

export const dynamic = "force-dynamic";








export async function GET(
  req: NextRequest
) {

  const session =
  await getSession();


  if(
  !session ||
  session.role !== "admin"
  ){

  return NextResponse.json(
  {
  error:"Unauthorized"
  },
  {
  status:403
  }
  );

  }




  try {


    const searchParams =
      req.nextUrl.searchParams;


    const q =
      searchParams
        .get("q")
        ?.trim();






    const [
      {
        value: totalTeams
      },
    ] =
      await db
        .select({
          value: count(),
        })
        .from(teams);






    const [
      {
        value: verifiedTeams
      },
    ] =
      await db
        .select({
          value: count(),
        })
        .from(teams)
        .where(
          eq(
            teams.registrationStatus,
            "accepted"
          )
        );

    const [
      {
        value: pendingTeams
      },
    ] =
    await db
      .select({
        value: count(),
      })
      .from(teams)
      .where(
        eq(
          teams.registrationStatus,
          "pending"
        )
      );



    const [
      {
        value: rejectedTeams
      },
    ] =
    await db
      .select({
        value: count(),
      })
      .from(teams)
      .where(
        eq(
          teams.registrationStatus,
          "rejected"
        )
      );





    const [
      {
        value: polytechnicTeams
      },
    ] =
      await db
        .select({
          value: count(),
        })
        .from(teams)
        .where(
          eq(
            teams.category,
            "Polytechnic"
          )
        );







    const [
      {
        value: schoolTeams
      },
    ] =
      await db
        .select({
          value: count(),
        })
        .from(teams)
        .where(
          eq(
            teams.category,
            "School"
          )
        );







    const [
      {
        value: totalMembers
      },
    ] =
      await db
        .select({

          value:
            sql<number>`
              coalesce(
                sum(${teams.memberCount}),
                0
              )
            `,

        })
        .from(teams);

    const [
      {
        value: totalRevenue
      },
    ] =
    await db
      .select({
        value:
          sql<number>`
            coalesce(
              sum(${teams.feeAmount}),
              0
            )
          `,
      })
      .from(teams)
      .where(
        eq(
          teams.paymentStatus,
          "verified"
        )
      );






    const publishedAnnouncements =
      await db
        .select()
        .from(announcements)
        .where(
          eq(
            announcements.isPublished,
            true
          )
        )
        .orderBy(
          desc(
            announcements.createdAt
          )
        )
        .limit(6);










    let searchResults:
      Array<{

        id:string;

        teamCode:string;

        generatedTeamId:string | null;

        teamName:string;

        category:string;

        institution:string;

        memberCount:number;

        paymentStatus:string;

        registrationStatus:string;

        memberNames:string[];

      }>
      = [];








    if(q !== undefined){


      const matched =
        await db.query.teams.findMany({

          where:
            q
              ? or(

                  ilike(
                    teams.teamName,
                    `%${q}%`
                  ),


                  ilike(
                    teams.institution,
                    `%${q}%`
                  ),


                  ilike(
                    teams.teamCode,
                    `%${q}%`
                  ),


                  ilike(
                    teams.generatedTeamId,
                    `%${q}%`
                  )

                )

              : undefined,



          with:{
            members:true,
          },



          orderBy:[
            desc(
              teams.createdAt
            ),
          ],



          limit:30,

        });








      searchResults =
        matched.map((t)=>({

          id:
            t.id,


          teamCode:
            t.teamCode,


          generatedTeamId:
            t.generatedTeamId,


          teamName:
            t.teamName,


          category:
            t.category,


          institution:
            t.institution,


          memberCount:
            t.memberCount,


          paymentStatus:
            t.paymentStatus,


          registrationStatus:
            t.registrationStatus,



          memberNames:
            t.members
              .sort(
                (a,b)=>
                  a.memberOrder -
                  b.memberOrder
              )
              .map(
                (m)=>
                  m.name
              ),

        }));

    }









    return NextResponse.json({

      stats:{

        totalTeams,

        acceptedTeams:
          verifiedTeams,

        pendingTeams,

        rejectedTeams,

        polytechnicTeams,

        schoolTeams,

        totalParticipants:
          Number(totalMembers) || 0,

        totalRevenue:
          Number(totalRevenue) || 0,

      },



      announcements:
        publishedAnnouncements,



      teams:
        searchResults,

    });





  }

  catch(err){


    console.error(
      "Stats API error:",
      err
    );



    return NextResponse.json(
      {
        error:
          "Failed to load stats",
      },
      {
        status:500,
      }
    );

  }

}