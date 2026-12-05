import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { createServerClient } from "@supabase/ssr";


export async function proxy(req: NextRequest) {


  console.log(
    "🔥 PROXY RUNNING:",
    req.nextUrl.pathname
  );


  let response = NextResponse.next();



  const supabase = createServerClient(

    process.env.NEXT_PUBLIC_SUPABASE_URL!,

    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,

    {

      cookies: {

        getAll() {

          return req.cookies.getAll();

        },


        setAll(cookies) {


          cookies.forEach(({ name, value }) => {

            req.cookies.set(
              name,
              value
            );

          });



          response = NextResponse.next();



          cookies.forEach(
            ({ name, value, options }) => {

              response.cookies.set(
                name,
                value,
                options
              );

            }
          );


        },


      },


    }

  );





  /*
  =========================
  ADMIN PROTECTION
  =========================
  */


  if (
    req.nextUrl.pathname.startsWith("/admin")
  ) {



    const {
      data:{
        user
      }
    } = await supabase.auth.getUser();





    if(!user){

      return NextResponse.rewrite(

        new URL(
          "/not-found",
          req.url
        )

      );

    }





    const {
      data: profile,
      error
    } = await supabase

      .from("profiles")

      .select("role")

      .eq(
        "user_id",
        user.id
      )

      .single();





    if(
      error ||
      !profile ||
      profile.role !== "admin"
    ){

      return NextResponse.rewrite(

        new URL(
          "/not-found",
          req.url
        )

      );

    }


  }







  /*
  =========================
  REGISTER PROTECTION
  =========================
  */


  if(
    req.nextUrl.pathname === "/register"
  ){



    const {
      data:{
        user
      }
    } = await supabase.auth.getUser();





    // Not logged in

    if(!user){

      return NextResponse.redirect(

        new URL(
          "/login",
          req.url
        )

      );

    }






    // Check profile

    const {
    data: profile,
    error: profileError,
    } = await supabase
    .from("profiles")
    .select("*")
    .eq(
        "user_id",
        user.id
    )
    .maybeSingle();

    console.log("USER ID:", user.id);
    console.log("PROFILE:", profile);
    console.log("PROFILE ERROR:", profileError);




    if(profile){


      // Check existing team

      const {
        data: team
      } = await supabase

        .from("teams")

        .select("id")

        .eq(
          "captain_id",
          profile.id
        )

        .maybeSingle();

    console.log("TEAM:", team);





      if(team){

        return NextResponse.redirect(

          new URL(
            "/dashboard",
            req.url
          )

        );

      }


    }



  }






  return response;


}







export const config = {


  matcher:[

    "/admin",

    "/admin/:path*",

    "/register",

  ],


};