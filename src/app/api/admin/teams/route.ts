import { NextRequest, NextResponse } from "next/server";
import { db } from "@/db";
import { teams } from "@/db/schema";
import { getSession } from "@/lib/auth";
import { sendAndLogEmail } from "@/lib/email";
import { asc, desc, eq } from "drizzle-orm";

export const dynamic = "force-dynamic";

export async function GET() {
  const session = await getSession();

  if (!session || session.role !== "admin") {
    return NextResponse.json(
      { error: "Admin access required" },
      { status: 403 }
    );
  }


  const allTeams = await db.query.teams.findMany({
    with: {
      members: true,
      captain: true,
    },
    orderBy: [desc(teams.createdAt)],
  });


  const safeTeams = allTeams.map((team) => ({
    ...team,
    members: team.members.sort(
      (a, b) => a.memberOrder - b.memberOrder
    ),
  }));


  const analytics = {
    totalTeams: safeTeams.length,

    acceptedTeams:
      safeTeams.filter(
        (t) => t.registrationStatus === "accepted"
      ).length,

    pendingTeams:
      safeTeams.filter(
        (t) => t.registrationStatus === "pending"
      ).length,

    rejectedTeams:
      safeTeams.filter(
        (t) => t.registrationStatus === "rejected"
      ).length,


    verifiedPayments:
      safeTeams.filter(
        (t) => t.paymentStatus === "verified"
      ).length,


    pendingPayments:
      safeTeams.filter(
        (t) => t.paymentStatus === "pending"
      ).length,


    totalRevenue:
      safeTeams
        .filter(
          (t) => t.paymentStatus === "verified"
        )
        .reduce(
          (sum, t) => sum + t.feeAmount,
          0
        ),


    totalParticipants:
      safeTeams.reduce(
        (sum, t) => sum + t.memberCount,
        0
      ),
  };


  return NextResponse.json({
    teams: safeTeams,
    stats : analytics,
  });
}




export async function PATCH(req: NextRequest) {

  const session = await getSession();

  if (!session || session.role !== "admin") {
    return NextResponse.json(
      { error:"Admin access required" },
      {status:403}
    );
  }


  const body = await req.json();

  const {
    action,
    teamId,
    adminNotes,
  } = body;



  if(!teamId){
    return NextResponse.json(
      {error:"teamId required"},
      {status:400}
    );
  }



  const target =
    await db.query.teams.findFirst({
      where:eq(
        teams.id,
        teamId
      ),
      with:{
        captain:true,
      }
    });



  if(!target){
    return NextResponse.json(
      {error:"Team not found"},
      {status:404}
    );
  }



  if(action==="verify_payment"){

    await db.update(teams)
      .set({
        paymentStatus:"verified",
        updatedAt:new Date(),
      })
      .where(
        eq(
          teams.id,
          teamId
        )
      );

  }



  else if(action==="reject_payment"){


    await db.update(teams)
      .set({
        paymentStatus:"rejected",
        updatedAt:new Date(),
      })
      .where(
        eq(
          teams.id,
          teamId
        )
      );

  }



  else if(action==="accept_team"){


    await db.update(teams)
      .set({

        registrationStatus:"accepted",
        paymentStatus:"verified",

        updatedAt:new Date(),

      })
      .where(
        eq(
          teams.id,
          teamId
        )
      );



    if(target.captain?.email){

      await sendAndLogEmail({

        teamId:target.id,

        to:target.captain.email,

        subject:
          "[CodeCarnival 1.0] Team Accepted",

        body:
`Congratulations ${target.teamName}

Your team has been accepted for CodeCarnival 1.0.

Team Code:
${target.teamCode}

Thank you.
CodeCarnival Organizing Committee`

      });

    }


  }



  else if(action==="reject_team"){


    await db.update(teams)
      .set({

        registrationStatus:"rejected",

        updatedAt:new Date(),

      })
      .where(
        eq(
          teams.id,
          teamId
        )
      );


  }



  else if(action==="update_notes"){


    await db.update(teams)
      .set({

        adminNotes:
          adminNotes ?? null,

        updatedAt:new Date(),

      })
      .where(
        eq(
          teams.id,
          teamId
        )
      );


  }



  else{

    return NextResponse.json(
      {
        error:"Unknown action"
      },
      {
        status:400
      }
    );

  }



  const updated =
    await db.query.teams.findFirst({

      where:eq(
        teams.id,
        teamId
      ),

      with:{
        members:true,
        captain:true,
      }

    });



  return NextResponse.json({
    team:updated
  });

}