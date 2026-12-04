import { NextResponse } from "next/server";
import { getSessionCookieName } from "@/lib/auth";
import { createSupabaseServerClient } from "@/lib/supabase/server";


export async function POST() {

  try {

    const supabase =
      await createSupabaseServerClient();


    if(supabase){

      await supabase.auth.signOut();

    }


  } catch(err){

    console.error(
      "Logout error:",
      err
    );

  }



  const res =
    NextResponse.json({
      ok:true,
    });



  res.cookies.set(
    getSessionCookieName(),
    "",
    {

      httpOnly:true,

      sameSite:"lax",

      secure:
        process.env.NODE_ENV === "production",

      path:"/",

      expires:
        new Date(0),

      maxAge:0,

    }
  );



  return res;

}