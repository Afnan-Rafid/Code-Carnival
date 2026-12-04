import { NextResponse } from "next/server";
import { db } from "@/db";
import { teams } from "@/db/schema";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { eq } from "drizzle-orm";

export const dynamic = "force-dynamic";


export async function GET() {
  try {

    const supabase =
      await createSupabaseServerClient();


    if (!supabase) {
      return NextResponse.json(
        {
          error: "Authentication unavailable",
        },
        {
          status: 500,
        }
      );
    }



    const {
      data:{
        user,
      },
    } =
      await supabase.auth.getUser();



    if (!user) {
      return NextResponse.json(
        {
          error:"Unauthorized",
        },
        {
          status:401,
        }
      );
    }





    const team =
      await db.query.teams.findFirst({

        where:
          eq(
            teams.captainId,
            user.id
          ),

        with:{
          members:true,
        },

      });





    if (!team) {

      return NextResponse.json(
        {
          error:
            "No team found",
        },
        {
          status:404,
        }
      );

    }





    if (
      team.registrationStatus !== "accepted"
    ) {

      return NextResponse.json(
        {
          error:
            "Registration is not approved yet",
        },
        {
          status:403,
        }
      );

    }





    return NextResponse.json({

      slip:{

        contest:
          "CodeCarnival 1.0",


        team:{
          
          teamId:
            team.generatedTeamId,

          teamCode:
            team.teamCode,

          teamName:
            team.teamName,

          category:
            team.category,

          institution:
            team.institution,

        },



        payment:{

          status:
            team.paymentStatus,

          transactionId:
            team.transactionId,

        },



        coach:{

          name:
            team.coachName,

          email:
            team.coachEmail,

          phone:
            team.coachPhone,

          designation:
            team.coachDesignation,

        },



        members:
          team.members
            .sort(
              (a,b)=>
                a.memberOrder -
                b.memberOrder
            )
            .map(
              (member)=>({

                order:
                  member.memberOrder,

                name:
                  member.name,

                email:
                  member.email,

                phone:
                  member.phone,

                institution:
                  member.institution,

                studentId:
                  member.studentId,

                department:
                  member.department,

                semesterOrClass:
                  member.semesterOrClass,

                language:
                  member.language,

              })
            ),



        event:{

          venue:
            "71 Auditorium, Daffodil Plaza",

          date:
            "9 January 2027",

          reportingTime:
            "8:00 AM",

        },


      },

    });



  } catch(err){

    console.error(
      "Registration slip error:",
      err
    );


    return NextResponse.json(
      {
        error:
          "Failed to generate registration slip",
      },
      {
        status:500,
      }
    );

  }
}