import { NextRequest, NextResponse } from "next/server";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { db } from "@/db";
import { teams } from "@/db/schema";
import { eq } from "drizzle-orm";

export const dynamic = "force-dynamic";


export async function POST(req: NextRequest) {

  try {

    const supabase =
      await createSupabaseServerClient();



    if (!supabase) {
      return NextResponse.json(
        {
          error:"Authentication unavailable",
        },
        {
          status:500,
        }
      );
    }




    const {
      data:{
        user,
      },
    } =
      await supabase.auth.getUser();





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





    const formData =
      await req.formData();



    const file =
      formData.get("file") as File;



    if (!file) {

      return NextResponse.json(
        {
          error:"No file provided",
        },
        {
          status:400,
        }
      );

    }





    const allowedTypes = [

      "image/png",
      "image/jpeg",
      "image/jpg",
      "application/pdf",

    ];



    if (
      !allowedTypes.includes(file.type)
    ) {

      return NextResponse.json(
        {
          error:
            "Only JPG, PNG and PDF allowed",
        },
        {
          status:400,
        }
      );

    }





    // Max 5MB

    if (
      file.size > 5 * 1024 * 1024
    ) {

      return NextResponse.json(
        {
          error:
            "File size must be under 5MB",
        },
        {
          status:400,
        }
      );

    }






    const team =
      await db.query.teams.findFirst({

        where:
          eq(
            teams.captainId,
            user.id
          ),

      });





    if (!team) {

      return NextResponse.json(
        {
          error:
            "Team not found",
        },
        {
          status:404,
        }
      );

    }






    const fileExt =
      file.name.split(".").pop();



    const fileName =
      `${team.id}-${Date.now()}.${fileExt}`;





    const buffer =
      Buffer.from(
        await file.arrayBuffer()
      );





    const {
      data,
      error,
    } =
      await supabase.storage
        .from("payment-slips")
        .upload(
          fileName,
          buffer,
          {
            contentType:
              file.type,

            upsert:true,

          }
        );





    if (error) {

      console.error(
        "Upload error:",
        error
      );


      return NextResponse.json(
        {
          error:
            "Upload failed",
        },
        {
          status:500,
        }
      );

    }





    const {
      data:{
        publicUrl,
      },
    } =
      supabase.storage
        .from("payment-slips")
        .getPublicUrl(
          data.path
        );







    await db
      .update(teams)
      .set({

        paymentScreenshot:
          publicUrl,

        updatedAt:
          new Date(),

      })

      .where(
        eq(
          teams.id,
          team.id
        )
      );







    return NextResponse.json({

      success:true,

      url:
        publicUrl,

    });




  } catch(err){

    console.error(
      "Payment upload error:",
      err
    );


    return NextResponse.json(
      {
        error:
          "Failed to upload payment slip",
      },
      {
        status:500,
      }
    );

  }

}