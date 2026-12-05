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
          session.id,


          email:
          session.email,


          name:
          session.name,


          role:
          session.role,



          teamId:
          session.role === "participant"
          ?
          session.teamId
          :
          null,


          teamName:
          session.role === "participant"
          ?
          session.teamName
          :
          null,


          teamCode:
          session.role === "participant"
          ?
          session.teamCode
          :
          null,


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