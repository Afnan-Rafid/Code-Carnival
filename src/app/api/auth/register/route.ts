import { NextRequest, NextResponse } from "next/server";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { db } from "@/db";
import { eq } from "drizzle-orm";
import { profiles, teams, teamMembers } from "@/db/schema";
import {
  signSession,
  getSessionCookieName,
} from "@/lib/auth";
export async function POST(req: NextRequest) {

  try {

    const body = await req.json();


    const {
      fullName,

      teamName,
      category,
      institution,
      memberCount,
      feeAmount,

      coachName,
      coachEmail,
      coachPhone,
      coachDesignation,

      paymentMethod,
      transactionId,
      senderPhone,
      paymentScreenshot,

      members,

    } = body;



    if(
      !teamName ||
      !Array.isArray(members)
    ){

      return NextResponse.json(
        {
          error:"Required fields missing"
        },
        {
          status:400
        }
      );

    }
    if(![1,2,3].includes(memberCount)){

      return NextResponse.json(
        {
          error:"Invalid member count"
        },
        {
          status:400
        }
      );

    }    
    if(members.length !== memberCount){

      return NextResponse.json(
        {
          error:"Member count mismatch"
        },
        {
          status:400
        }
      );

    }


    /*
    ========================
    AUTH USER CHECK
    ========================
    */


    const supabase =
      await createSupabaseServerClient();



    if(!supabase){

      return NextResponse.json(
        {
          error:"Supabase not configured"
        },
        {
          status:500
        }
      );

    }



    const {
      data:{
        user
      },
      error:userError

    } = await supabase.auth.getUser();



    if(userError || !user){

      return NextResponse.json(
        {
          error:"Please login first"
        },
        {
          status:401
        }
      );

    }





    /*
    ========================
    CREATE PROFILE
    ========================
    */


    let profile;


    const existingProfile =
      await db.query.profiles.findFirst({
        where:(profiles, {eq}) =>
          eq(
            profiles.userId,
            user.id
          )
      });



    if(existingProfile){

    await db
    .update(profiles)
    .set({

    fullName:
    fullName || existingProfile.fullName,

    phone:
    members[0]?.phone || existingProfile.phone,

    institution:
    institution || existingProfile.institution,

    studentId:
    members[0]?.studentId || existingProfile.studentId,

    updatedAt:
    new Date()

    })
    .where(eq(
    profiles.id,
    existingProfile.id
    ));


    profile = existingProfile;

    }
    else{


      const profileResult =
      await db
      .insert(profiles)
      .values({

        userId:user.id,

        fullName:
          fullName || "Participant",

        email:
          user.email!,

        phone:
          members[0]?.phone || null,

        institution:
          institution || null,

        studentId:
          members[0]?.studentId || null,

        role:
          "participant"

      })
      .returning();



      profile = profileResult[0];

    }


    const existingTeam = await db.query.teams.findFirst({
      where:(teams,{eq}) =>
        eq(teams.captainId, profile.id)
    });


    if(existingTeam){
      return NextResponse.json(
        {
          error:"You already have a registered team"
        },
        {
          status:400
        }
      );
    }


    /*
    ========================
    CREATE TEAM
    ========================
    */

    const existingTeamName =
    await db.query.teams.findFirst({

    where:(teams,{eq}) =>
      eq(
        teams.teamName,
        teamName
      )

    });


    if(existingTeamName){

    return NextResponse.json(
    {
    error:"Team name already exists"
    },
    {
    status:400
    }
    );

    }

    if(!transactionId){

    return NextResponse.json(
      {
      error:"Transaction ID required"
      },
      {
      status:400
      }
    );

    }

    const existingPayment =
    await db.query.teams.findFirst({

    where:(teams,{eq}) =>
      eq(
        teams.transactionId,
        transactionId
      )

    });


    if(existingPayment){

    return NextResponse.json(
      {
      error:"Transaction ID already used"
      },
      {
      status:400
      }
    );

    }



    const teamResult =
      await db
      .insert(teams)
      .values({

        teamCode:
          `CC-${Date.now()}`,

        generatedTeamId:
          `CC-${Date.now()}`,

        contestId:
          "cc27",


        teamName,

        category,

        institution,


        memberCount,

        feeAmount,


        captainId:
          profile.id,



        coachName:
          coachName || null,


        coachEmail:
          coachEmail || null,


        coachPhone:
          coachPhone || null,


        coachDesignation:
          coachDesignation || null,



        paymentMethod,

        transactionId,


        senderPhone:
          senderPhone || null,


        paymentScreenshot:
          paymentScreenshot || null,



        paymentStatus:
          "pending",



        registrationStatus:
          "pending"


      })
      .returning();



    const createdTeam =
      teamResult[0];







    /*
    ========================
    CREATE MEMBERS
    ========================
    */


    const memberData =
      members.map(
        (member:any,index:number)=>({

          teamId:
            createdTeam.id,


          memberOrder:
            index + 1,


          name:
            member.name,


          email:
            member.email,


          phone:
            member.phone,


          institution:
            institution,


          studentId:
            member.studentId,


          department:
            member.department,


          semesterOrClass:
            member.semester,


          language:
            member.language,


          codeforcesHandle:
            member.codeforcesHandle || null,


          githubUrl:
            member.githubUrl || null,


          tshirtSize:
            member.tshirtSize || "L"

        })
      );





    await db
    .insert(teamMembers)
    .values(memberData);

    const token = signSession({

      id: user.id,

      profileId: profile.id,

      role: "participant",

      teamId: createdTeam.id,

      teamCode: createdTeam.teamCode,

      teamName: createdTeam.teamName,

      name: profile.fullName,

      email: user.email!,

      authProvider:"supabase",

    });


    const res = NextResponse.json({

      success:true,

      message:
        "Registration completed",

      teamId:
        createdTeam.id

    });


    res.cookies.set(

      getSessionCookieName(),

      token,

      {

        httpOnly:true,

        sameSite:"lax",

        secure:
          process.env.NODE_ENV === "production",

        path:"/",

        maxAge:
          60 * 60 * 24 * 7,

      }

    );


    return res;





  }
  catch(error:any){


    console.error(
      "Registration error:",
      error
    );


    return NextResponse.json(
      {
        error:
          error.message ||
          "Registration failed"
      },
      {
        status:500
      }
    );

  }

}