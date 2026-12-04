import { NextResponse } from "next/server";
import { getSession } from "@/lib/auth";


export async function GET(){

  try{

    const session =
      await getSession();


    if(!session){

      return NextResponse.json(
        {
          user:null,
        },
        {
          status:401,
        }
      );

    }



    return NextResponse.json(
      {

        user:{

          id:
          "id" in session
          ? session.id
          : null,


          email:
          session.email,


          name:
          session.name,


          role:
          session.role,



          team:

          session.role === "participant"

          ? {

              id:
              session.teamId,


              name:
              session.teamName,


              code:
              session.teamCode,


            }

          : null,


        }

      },
      {
        status:200,
      }
    );


  }
  catch(err){

    console.error(
      "Session API error:",
      err
    );


    return NextResponse.json(
      {
        user:null,
      },
      {
        status:500,
      }
    );

  }

}