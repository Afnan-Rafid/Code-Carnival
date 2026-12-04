import { NextRequest, NextResponse } from "next/server";
import { db } from "@/db";
import { sponsors } from "@/db/schema";
import { getSession } from "@/lib/auth";
import { ensureSeeded } from "@/lib/seed";
import { asc, eq } from "drizzle-orm";

export const dynamic = "force-dynamic";


export async function GET() {
  await ensureSeeded();

  const list = await db
    .select()
    .from(sponsors)
    .orderBy(
      asc(sponsors.displayOrder),
      asc(sponsors.id)
    );

  return NextResponse.json({
    sponsors: list,
  });
}



export async function POST(req: NextRequest) {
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


  if (!body.name || !body.tier) {
    return NextResponse.json(
      {
        error: "Name and tier are required",
      },
      {
        status: 400,
      }
    );
  }



  const [created] = await db
    .insert(sponsors)
    .values({
      name: String(body.name).trim(),

      tier: String(body.tier).trim(),

      website:
        body.website?.trim() || null,

      description:
        body.description?.trim() || null,

      logoText:
        body.logoText?.trim() ||
        String(body.name).slice(0, 12),

      displayOrder:
        Number(body.displayOrder) || 0,
    })
    .returning();



  return NextResponse.json(
    {
      sponsor: created,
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
    .update(sponsors)
    .set({
      name: body.name
        ? String(body.name).trim()
        : undefined,

      tier: body.tier
        ? String(body.tier).trim()
        : undefined,

      website:
        body.website !== undefined
          ? body.website?.trim() || null
          : undefined,

      description:
        body.description !== undefined
          ? body.description?.trim() || null
          : undefined,

      logoText:
        body.logoText !== undefined
          ? body.logoText?.trim() || null
          : undefined,

      displayOrder:
        body.displayOrder !== undefined
          ? Number(body.displayOrder)
          : undefined,
    })
    .where(
      eq(
        sponsors.id,
        String(body.id)
      )
    )
    .returning();



  return NextResponse.json({
    sponsor: updated,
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



  const id =
    req.nextUrl.searchParams.get("id");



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
    .delete(sponsors)
    .where(
      eq(
        sponsors.id,
        id
      )
    );



  return NextResponse.json({
    ok: true,
  });
}