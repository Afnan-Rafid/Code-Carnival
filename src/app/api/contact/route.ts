import { NextRequest, NextResponse } from "next/server";
import { db } from "@/db";
import { contactMessages } from "@/db/schema";
import { getSession } from "@/lib/auth";
import { desc, eq } from "drizzle-orm";

export const dynamic = "force-dynamic";


export async function GET() {
  const session = await getSession();

  if (!session || session.role !== "admin") {
    return NextResponse.json(
      { error: "Admin required" },
      { status: 403 }
    );
  }


  const list = await db
    .select()
    .from(contactMessages)
    .orderBy(desc(contactMessages.createdAt));


  return NextResponse.json({
    messages: list
  });
}



export async function POST(req: NextRequest) {

  const body = await req.json();


  if (
    !body.name ||
    !body.email ||
    !body.subject ||
    !body.message
  ) {
    return NextResponse.json(
      {
        error:
          "Name, email, subject, and message are required"
      },
      {
        status:400
      }
    );
  }



  const [created] =
    await db
      .insert(contactMessages)
      .values({

        name:
          String(body.name).trim(),

        email:
          String(body.email).trim(),

        phone:
          body.phone
            ? String(body.phone).trim()
            : null,

        subject:
          String(body.subject).trim(),

        message:
          String(body.message).trim(),

      })
      .returning();



  return NextResponse.json(
    {
      message: created
    },
    {
      status:201
    }
  );
}





export async function PATCH(req: NextRequest) {

  const session = await getSession();


  if (!session || session.role !== "admin") {

    return NextResponse.json(
      {
        error:"Admin required"
      },
      {
        status:403
      }
    );

  }



  const body = await req.json();


  if (!body.id) {

    return NextResponse.json(
      {
        error:"Message id required"
      },
      {
        status:400
      }
    );

  }



  const [updated] =
    await db
      .update(contactMessages)
      .set({
        isResolved:
          Boolean(body.isResolved)
      })
      .where(
        eq(
          contactMessages.id,
          body.id
        )
      )
      .returning();



  return NextResponse.json({
    message: updated
  });

}