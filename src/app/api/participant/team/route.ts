import { NextRequest, NextResponse } from "next/server";
import { db } from "@/db";
import {
  announcements,
  teamMembers,
  teams,
  profiles,
} from "@/db/schema";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { CONTEST_INFO } from "@/lib/contest-data";
import { desc, eq } from "drizzle-orm";

export const dynamic = "force-dynamic";



async function getAuthenticatedUser() {

  const supabase =
    await createSupabaseServerClient();


  if (!supabase) {
    return null;
  }


  const {
    data: {
      user,
    },
  } = await supabase.auth.getUser();


  if (!user) {
    return null;
  }


  return user;
}

async function getParticipantProfile(userId: string) {

  const profile =
    await db.query.profiles.findFirst({

      where:
        eq(
          profiles.userId,
          userId
        ),

    });


  if(
    !profile ||
    profile.role !== "participant"
  ){
    return null;
  }


  return profile;

}











export async function GET() {

  const user =
    await getAuthenticatedUser();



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





  const profile =
    await getParticipantProfile(
      user.id
    );


  if(!profile){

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
          profile.id
        ),


      with:{
        members:true,
      },

    });





  if (!team) {

    return NextResponse.json(
      {
        error:"Team not found",
      },
      {
        status:404,
      }
    );

  }






  const updates =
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
      );






  const canEdit =
    new Date() <=
    new Date(
      CONTEST_INFO.registrationDeadlineIso
    );






  return NextResponse.json({

    team:{

      ...team,


      members:
        team.members.sort(
          (a,b)=>
            a.memberOrder -
            b.memberOrder
        ),

    },


    announcements:
      updates,


    canEdit,

  });


}









export async function PUT(
  req:NextRequest
) {


  const user =
    await getAuthenticatedUser();



  if(!user){

    return NextResponse.json(
      {
        error:"Unauthorized",
      },
      {
        status:401,
      }
    );

  }





  const profile =
    await getParticipantProfile(
      user.id
    );


  if(!profile){

    return NextResponse.json(
      {
        error:"Unauthorized",
      },
      {
        status:401,
      }
    );

  }






  if(
    new Date() >
    new Date(
      CONTEST_INFO.registrationDeadlineIso
    )
  ){

    return NextResponse.json(
      {
        error:
        "Editing is locked because registration deadline has passed.",
      },
      {
        status:403,
      }
    );

  }






  try{


    const body =
      await req.json();



    const {
      teamName,
      institution,
      coachName,
      coachEmail,
      coachPhone,
      coachDesignation,
      members,

    } = body;







    if(
      !teamName ||
      !institution ||
      !Array.isArray(members) ||
      members.length===0
    ){

      return NextResponse.json(
        {
          error:
          "Team name, institution, and members are required.",
        },
        {
          status:400,
        }
      );

    }








    await db
      .update(teams)
      .set({

        teamName:
          String(teamName).trim(),


        institution:
          String(institution).trim(),


        coachName:
          coachName?.trim() || null,


        coachEmail:
          coachEmail?.trim() || null,


        coachPhone:
          coachPhone?.trim() || null,


        coachDesignation:
          coachDesignation?.trim() || null,


        updatedAt:
          new Date(),

      })

      .where(

        eq(
          teams.captainId,
          profile.id
        )

      );









    for(
      const m of members
    ){

      if(m.id){

        await db
          .update(teamMembers)

          .set({

            name:
              String(m.name).trim(),


            phone:
              String(m.phone).trim(),


            institution:
              String(m.institution).trim(),


            studentId:
              String(m.studentId).trim(),


            department:
              String(m.department).trim(),


            semesterOrClass:
              String(m.semesterOrClass).trim(),


            language:
              String(m.language),


            codeforcesHandle:
              m.codeforcesHandle?.trim()
              || null,


            githubUrl:
              m.githubUrl?.trim()
              || null,


            tshirtSize:
              m.tshirtSize
              || "L",

          })


          .where(

            eq(
              teamMembers.id,
              String(m.id)
            )

          );


      }


    }









    const updated =
      await db.query.teams.findFirst({

        where:
          eq(
            teams.captainId,
            profile.id
          ),


        with:{
          members:true,
        },

      });







    if(!updated){

      return NextResponse.json(
        {
          error:"Team not found",
        },
        {
          status:404,
        }
      );

    }







    return NextResponse.json({

      team:{

        ...updated,


        members:
          updated.members.sort(
            (a,b)=>
              a.memberOrder -
              b.memberOrder
          ),

      },

    });






  }

  catch(err){


    console.error(
      "Participant update error:",
      err
    );



    return NextResponse.json(
      {
        error:
        "Failed to update team details",
      },
      {
        status:500,
      }
    );

  }

}