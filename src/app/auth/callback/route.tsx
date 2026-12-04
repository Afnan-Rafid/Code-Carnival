import { NextResponse } from "next/server";
import { createServerClient } from "@supabase/ssr";
import { cookies } from "next/headers";


export async function GET(
  request: Request
) {


  const {searchParams, origin} =
    new URL(request.url);



  const code =
    searchParams.get("code");



  if(!code){

    return NextResponse.redirect(
      `${origin}/login?error=no_code`
    );

  }




  const cookieStore =
    await cookies();




  const supabase =
    createServerClient(

      process.env
      .NEXT_PUBLIC_SUPABASE_URL!,

      process.env
      .NEXT_PUBLIC_SUPABASE_ANON_KEY!,


      {

        cookies:{

          getAll(){

            return cookieStore.getAll();

          },


          setAll(cookiesToSet){

            try{

              cookiesToSet.forEach(
                ({
                  name,
                  value,
                  options
                })=>{

                  cookieStore.set(
                    name,
                    value,
                    options
                  );

                }
              );

            }

            catch{

              // Ignore cookie error
              // Server component restriction

            }

          }


        }

      }

    );





  const {
    error

  } =
  await supabase.auth.exchangeCodeForSession(
    code
  );





  if(error){


    console.error(
      "AUTH CALLBACK ERROR:",
      error.message
    );


    return NextResponse.redirect(
      `${origin}/login?error=verification_failed`
    );


  }





  return NextResponse.redirect(
    `${origin}/dashboard`
  );


}