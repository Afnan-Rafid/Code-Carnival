import { NextRequest, NextResponse } from "next/server";
import { db } from "@/db";
import { teams, profiles } from "@/db/schema";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import {
  getSessionCookieName,
  signSession,
} from "@/lib/auth";
import { eq } from "drizzle-orm";

export async function POST(req: NextRequest) {

  try {

    const {
    email,
    password,
    } = await req.json();



    if (!email || !password) {

      return NextResponse.json(
        {
          error:
            "Email and password are required",
        },
        {
          status:400,
        }
      );

    }



    const cleanEmail =
      String(email)
        .trim()
        .toLowerCase();



    const supabase =
      await createSupabaseServerClient();



    if(!supabase){

      return NextResponse.json(
        {
          error:
            "Supabase authentication is not configured",
        },
        {
          status:500,
        }
      );

    }




    // =========================
    // SUPABASE LOGIN
    // =========================


    const {
      data,
      error,
    } =
      await supabase.auth.signInWithPassword({

        email: cleanEmail,

        password:
          String(password),

      });





    if(error || !data.user){

      return NextResponse.json(
        {
          error:
            "Invalid email or password",
        },
        {
          status:401,
        }
      );

    }




    const user =
      data.user;




    // =========================
    // EMAIL VERIFICATION CHECK
    // =========================


    if(!user.email_confirmed_at){

      return NextResponse.json(
        {
          error:
            "Please verify your email first",
        },
        {
          status:403,
        }
      );

    }






    // =========================
    // GET PROFILE
    // =========================


    const profile =
      await db.query.profiles.findFirst({

        where:
          eq(
            profiles.userId,
            user.id
          ),

      });






    if(!profile){

      return NextResponse.json(
        {
          error:
            "Profile not found. Please complete registration.",
        },
        {
          status:404,
        }
      );

    }






    // =========================
    // ADMIN LOGIN
    // =========================


    if(
      profile.role === "admin"
    ){


      const token =
        signSession({

          id:user.id,

          role:"admin",

          email:
            cleanEmail,

          name:
            profile.fullName,

          authProvider:
            "supabase",

        });





      const res =
        NextResponse.json({

          user:{

            role:"admin",

            email:
              cleanEmail,

          },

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








    // =========================
    // PARTICIPANT CHECK
    // =========================


    if(
      profile.role !== "participant"
    ){

      return NextResponse.json(
        {
          error:
            "You are not a participant",
        },
        {
          status:403,
        }
      );

    }








    // =========================
    // FIND TEAM
    // captainId -> profiles.id
    // =========================


    // const team =
    //   await db.query.teams.findFirst({

    //     where:
    //       eq(
    //         teams.captainId,
    //         profile.id
    //       ),

    //   });








    let team = null;


    for(let i = 0; i < 5; i++){

      team =
        await db.query.teams.findFirst({

          where:
            eq(
              teams.captainId,
              profile.id
            ),

        });


      if(team){
        break;
      }


      // wait 1 second before retry
      await new Promise(
        resolve => setTimeout(resolve,1000)
      );

    }



    if(!team){

      return NextResponse.json(
        {
          error:
            "No Team Found. Please contact support",
        },
        {
          status:404,
        }
      );

    }







    // =========================
    // CREATE SESSION
    // =========================


    const token =
      signSession({
        id:user.id,


        profileId:
          profile.id,

        role:"participant",

        teamId:
          team.id,

        teamCode:
          team.teamCode,

        teamName:
          team.teamName,

        name:
          team.teamName,

        email:
          cleanEmail,

        authProvider:
          "supabase",

      });







    const res =
      NextResponse.json({

        user:{

          role:
            "participant",

          teamId:
            team.id,

          teamCode:
            team.teamCode,

          teamName:
            team.teamName,

          email:
            cleanEmail,

        },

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

  catch(err){


    console.error(
      "Login error:",
      err
    );


    return NextResponse.json(
      {
        error:
          "Login failed",
      },
      {
        status:500,
      }
    );


  }

}