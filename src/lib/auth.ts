import crypto from "crypto";
import { cookies } from "next/headers";
import { db } from "@/db";
import { teams, profiles } from "@/db/schema";
import { eq } from "drizzle-orm";
import { createSupabaseServerClient } from "./supabase/server";


export type SessionUser =
  | {
      id: string;
      role: "admin";
      email: string;
      name: string;
      authProvider?: "supabase" | "otp" | "local";
    }
  | {
      id: string;
      profileId: string;
      role: "participant";
      teamId: string;
      teamCode: string;
      teamName: string;
      name: string;
      email: string;
      authProvider?: "supabase" | "otp" | "local";
    };



const SESSION_COOKIE_NAME = "cc_session";

const SECRET = process.env.AUTH_SECRET ?? "";


if(!SECRET){
  throw new Error("AUTH_SECRET is missing");
}


export const ADMIN_EMAIL =
  process.env.ADMIN_EMAIL || "";



export function signSession(payload:SessionUser){

  const data = Buffer.from(
    JSON.stringify({
      ...payload,
      exp:
        Date.now() +
        1000 * 60 * 60 * 24 * 7,
    })
  ).toString("base64url");



  const sig =
    crypto
    .createHmac(
      "sha256",
      SECRET
    )
    .update(data)
    .digest("base64url");


  return `${data}.${sig}`;

}




export function verifySessionToken(
 token:string | undefined
):SessionUser | null{


  if(
    !token ||
    !token.includes(".")
  ){
    return null;
  }



  const [data,sig] =
    token.split(".");


  const expectedSig =
    crypto
    .createHmac(
      "sha256",
      SECRET
    )
    .update(data)
    .digest("base64url");



  if(sig !== expectedSig){
    return null;
  }



  try{


    const parsed =
      JSON.parse(
        Buffer.from(
          data,
          "base64url"
        ).toString()
      );



    if(
      Date.now() > parsed.exp
    ){
      return null;
    }



    if(parsed.role==="admin"){

      return {

        id:parsed.id,

        role:"admin",

        email:parsed.email,

        name:parsed.name,

        authProvider:
          parsed.authProvider || "local"

      };

    }



    if(
      parsed.role==="participant"
    ){

      return {

        id:parsed.id,

        profileId:
          parsed.profileId,

        role:"participant",

        teamId:
          parsed.teamId,

        teamCode:
          parsed.teamCode,

        teamName:
          parsed.teamName,

        name:
          parsed.name ||
          parsed.teamName,

        email:
          parsed.email,

        authProvider:
          parsed.authProvider ||
          "supabase"

      };

    }


    return null;



  }
  catch{

    return null;

  }

}





export async function getSession():
Promise<SessionUser | null>{


  // Cookie session

  const cookieStore =
    await cookies();



  const token =
    cookieStore.get(
      SESSION_COOKIE_NAME
    )?.value;



  const cookieSession =
    verifySessionToken(token);



  if(cookieSession){
    return cookieSession;
  }




  // Supabase fallback

  try{


    const supabase = await createSupabaseServerClient();

    if (!supabase) {
      return null;
    }

    const {
      data: { user },
      error: supabaseError,
    } = await supabase.auth.getUser();


    if (supabaseError || !user) {
      return null;
    }



    if(!user){
      return null;
    }



    const email =
      user.email
      ?.trim()
      .toLowerCase();



    if(!email){
      return null;
    }





    const profile =
      await db.query.profiles.findFirst({

        where:
          eq(
            profiles.userId,
            user.id
          )

      });




    if(!profile){
      return null;
    }





    if(profile.role==="admin"){


      return {

        id:user.id,

        role:"admin",

        email,

        name:
          profile.fullName ||
          "CodeCarnival Admin",

        authProvider:"supabase"

      };


    }





    const team =
      await db.query.teams.findFirst({

        where:
          eq(
            teams.captainId,
            profile.id
          )

      });





    if(!team){
      return null;
    }





    return {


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


      email,


      authProvider:"supabase"


    };



  }
  catch(err){

    console.error(
      "Session error:",
      err
    );

    return null;

  }

}





export function getSessionCookieName(){

  return SESSION_COOKIE_NAME;

}