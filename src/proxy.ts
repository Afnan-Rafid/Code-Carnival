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
      data: {
        user
      }
    } = await supabase.auth.getUser();





    // Not logged in

    if (!user) {


      return NextResponse.rewrite(

        new URL(
          "/not-found",
          req.url
        )

      );


    }





    // Check user role from profiles table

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





    // Not admin

    if (
      error ||
      !profile ||
      profile.role !== "admin"
    ) {


      return NextResponse.rewrite(

        new URL(
          "/not-found",
          req.url
        )

      );


    }



  }





  return response;


}





export const config = {


  matcher: [

    "/admin",

    "/admin/:path*",


  ],


};