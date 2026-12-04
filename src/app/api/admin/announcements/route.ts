import { NextRequest, NextResponse } from "next/server";
import { db } from "@/db";
import { announcements } from "@/db/schema";
import { getSession } from "@/lib/auth";
import { ensureSeeded } from "@/lib/seed";
import { desc, eq } from "drizzle-orm";

export const dynamic = "force-dynamic";

export async function GET(req: NextRequest) {
  await ensureSeeded();

  const includeAll = req.nextUrl.searchParams.get("all") === "1";
  const session = await getSession();

  if (includeAll && session?.role === "admin") {
    const list = await db
      .select()
      .from(announcements)
      .orderBy(desc(announcements.createdAt));

    return NextResponse.json({
      announcements: list,
    });
  }

  const list = await db
    .select()
    .from(announcements)
    .where(eq(announcements.isPublished, true))
    .orderBy(desc(announcements.createdAt));

  return NextResponse.json({
    announcements: list,
  });
}


export async function POST(req: NextRequest) {
  const session = await getSession();

  if (!session || session.role !== "admin") {
    return NextResponse.json(
      { error: "Admin required" },
      { status: 403 }
    );
  }


  const body = await req.json();


  if (!body.title || !body.content) {
    return NextResponse.json(
      {
        error: "Title and content are required",
      },
      {
        status: 400,
      }
    );
  }


  const [created] = await db
    .insert(announcements)
    .values({
      title: String(body.title).trim(),
      content: String(body.content).trim(),
      type: body.type || "info",
      isPublished: body.isPublished !== false,
    })
    .returning();


  return NextResponse.json(
    {
      announcement: created,
    },
    {
      status: 201,
    }
  );
}



export async function PATCH(req: NextRequest) {
  const session = await getSession();


  if (!session || session.role !== "admin") {
    return NextResponse.json(
      {
        error: "Admin required",
      },
      {
        status: 403,
      }
    );
  }


  const body = await req.json();


  if (!body.id) {
    return NextResponse.json(
      {
        error: "ID required",
      },
      {
        status: 400,
      }
    );
  }



  const [updated] = await db
    .update(announcements)
    .set({
      title: body.title
        ? String(body.title).trim()
        : undefined,

      content: body.content
        ? String(body.content).trim()
        : undefined,

      type: body.type || undefined,

      isPublished:
        typeof body.isPublished === "boolean"
          ? body.isPublished
          : undefined,
    })
    .where(
      eq(
        announcements.id,
        String(body.id)
      )
    )
    .returning();



  return NextResponse.json({
    announcement: updated,
  });
}




export async function DELETE(req: NextRequest) {

  const session = await getSession();


  if (!session || session.role !== "admin") {
    return NextResponse.json(
      {
        error: "Admin required",
      },
      {
        status: 403,
      }
    );
  }



  const id = req.nextUrl.searchParams.get("id");


  if (!id) {
    return NextResponse.json(
      {
        error: "ID required",
      },
      {
        status: 400,
      }
    );
  }



  await db
    .delete(announcements)
    .where(
      eq(
        announcements.id,
        id
      )
    );


  return NextResponse.json({
    ok: true,
  });
}