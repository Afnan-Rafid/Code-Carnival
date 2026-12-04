import { NextRequest, NextResponse } from "next/server";
import { db } from "@/db";
import { emailLogs, teams, profiles } from "@/db/schema";
import { getSession } from "@/lib/auth";
import { sendAndLogEmail } from "@/lib/email";
import { desc, eq } from "drizzle-orm";

export const dynamic = "force-dynamic";

export async function GET() {
  const session = await getSession();

  if (!session || session.role !== "admin") {
    return NextResponse.json(
      { error: "Admin access required" },
      { status: 403 }
    );
  }

  const logs = await db
    .select()
    .from(emailLogs)
    .orderBy(desc(emailLogs.sentAt))
    .limit(50);

  return NextResponse.json({ logs });
}


export async function POST(req: NextRequest) {
  const session = await getSession();

  if (!session || session.role !== "admin") {
    return NextResponse.json(
      { error: "Admin access required" },
      { status: 403 }
    );
  }

  const body = await req.json();

  const {
    teamId,
    audience,
    subject,
    message,
  } = body;


  if (!subject || !message) {
    return NextResponse.json(
      { error: "Subject and message are required" },
      { status: 400 }
    );
  }


  let sentCount = 0;


  // Send to specific team
  if (teamId) {

    const result = await db
      .select({
        team: teams,
        captainEmail: profiles.email,
      })
      .from(teams)
      .leftJoin(
        profiles,
        eq(teams.captainId, profiles.id)
      )
      .where(eq(teams.id, teamId));


    const team = result[0];


    if (!team) {
      return NextResponse.json(
        { error: "Team not found" },
        { status: 404 }
      );
    }


    if (!team.captainEmail) {
      return NextResponse.json(
        { error: "Captain email not found" },
        { status: 400 }
      );
    }


    await sendAndLogEmail({
      teamId: team.team.id,

      to: team.captainEmail,

      subject: String(subject).trim(),

      body: String(message).trim(),
    });


    sentCount = 1;


  } else {


    // Send bulk email
    const allTeams = await db
      .select({
        team: teams,
        captainEmail: profiles.email,
      })
      .from(teams)
      .leftJoin(
        profiles,
        eq(teams.captainId, profiles.id)
      );


    const targets = allTeams.filter((t) => {

      if (audience === "accepted") {
        return t.team.registrationStatus === "accepted";
      }

      if (audience === "pending") {
        return t.team.registrationStatus === "pending";
      }

      return true;

    });



    for (const t of targets) {


      if (!t.captainEmail) {
        continue;
      }


      await sendAndLogEmail({

        teamId: t.team.id,

        to: t.captainEmail,


        subject: String(subject).trim(),


        body: String(message)
          .replaceAll(
            "{{teamName}}",
            t.team.teamName
          )
          .replaceAll(
            "{{teamCode}}",
            t.team.generatedTeamId || t.team.teamCode
          ),

      });


      sentCount++;

    }

  }


  return NextResponse.json({
    ok: true,
    sentCount,
  });
}