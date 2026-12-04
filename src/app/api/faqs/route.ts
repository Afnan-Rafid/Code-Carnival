import { NextRequest, NextResponse } from "next/server";
import { db } from "@/db";
import { faqs } from "@/db/schema";
import { getSession } from "@/lib/auth";
import { ensureSeeded } from "@/lib/seed";
import { asc, eq } from "drizzle-orm";

export const dynamic = "force-dynamic";


export async function GET() {

  await ensureSeeded();


  const list = await db
    .select()
    .from(faqs)
    .orderBy(
      asc(faqs.displayOrder),
      asc(faqs.id)
    );


  return NextResponse.json({
    faqs:list
  });

}



export async function POST(req: NextRequest) {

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



  if (!body.question || !body.answer) {

    return NextResponse.json(
      {
        error:"Question and answer are required"
      },
      {
        status:400
      }
    );

  }



  const [created] =
    await db
      .insert(faqs)
      .values({

        question:
          String(body.question).trim(),

        answer:
          String(body.answer).trim(),

        category:
          body.category
            ? String(body.category).trim()
            : "General",

        displayOrder:
          Number(body.displayOrder) || 0,

      })
      .returning();



  return NextResponse.json(
    {
      faq:created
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



  if (!body.id || !body.question || !body.answer) {

    return NextResponse.json(
      {
        error:"ID, question, and answer are required"
      },
      {
        status:400
      }
    );

  }



  const [updated] =
    await db
      .update(faqs)
      .set({

        question:
          String(body.question).trim(),

        answer:
          String(body.answer).trim(),

        category:
          body.category
            ? String(body.category).trim()
            : "General",

      })
      .where(
        eq(
          faqs.id,
          body.id
        )
      )
      .returning();



  return NextResponse.json({
    faq:updated
  });

}





export async function DELETE(req: NextRequest) {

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



  const id =
    req.nextUrl.searchParams.get("id");



  if (!id) {

    return NextResponse.json(
      {
        error:"ID required"
      },
      {
        status:400
      }
    );

  }



  await db
    .delete(faqs)
    .where(
      eq(
        faqs.id,
        id
      )
    );



  return NextResponse.json({
    ok:true
  });

}