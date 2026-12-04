import { NextRequest, NextResponse } from "next/server";
import { db } from "@/db";
import { teams } from "@/db/schema";
import { getSession } from "@/lib/auth";
import { desc } from "drizzle-orm";

export const dynamic = "force-dynamic";


export async function GET(req: NextRequest) {
  try {

    const session = await getSession();

    if (!session || session.role !== "admin") {
      return NextResponse.json(
        {
          error: "Admin access required",
        },
        {
          status: 403,
        }
      );
    }


    const format =
      req.nextUrl.searchParams.get("format") || "json";


    const allTeams =
      await db.query.teams.findMany({

        with:{
          members:true,
        },

        orderBy:[
          desc(
            teams.createdAt
          )
        ],

      });



    const exportData =
      allTeams.map((team)=>({

        id: team.id,

        teamCode:
          team.teamCode,

        generatedTeamId:
          team.generatedTeamId,

        contestId:
          team.contestId,

        teamName:
          team.teamName,

        category:
          team.category,

        institution:
          team.institution,

        memberCount:
          team.memberCount,

        feeAmount:
          team.feeAmount,

        paymentMethod:
          team.paymentMethod,

        transactionId:
          team.transactionId,

        senderPhone:
          team.senderPhone,

        paymentStatus:
          team.paymentStatus,

        registrationStatus:
          team.registrationStatus,


        coach:{
          name:
            team.coachName,

          email:
            team.coachEmail,

          phone:
            team.coachPhone,

          designation:
            team.coachDesignation,
        },


        members:
          team.members
            .sort(
              (a,b)=>
                a.memberOrder -
                b.memberOrder
            )
            .map((m)=>({

              order:
                m.memberOrder,

              name:
                m.name,

              email:
                m.email,

              phone:
                m.phone,

              institution:
                m.institution,

              studentId:
                m.studentId,

              department:
                m.department,

              semesterOrClass:
                m.semesterOrClass,

              language:
                m.language,

              codeforcesHandle:
                m.codeforcesHandle,

              githubUrl:
                m.githubUrl,

              tshirtSize:
                m.tshirtSize,

            })),


        createdAt:
          team.createdAt,

        updatedAt:
          team.updatedAt,

      }));




    // JSON export
    if(format === "json"){

      return NextResponse.json({
        teams: exportData,
      });

    }



    // CSV export
    const csvRows = [

      [
        "Team Code",
        "Team Name",
        "Category",
        "Institution",
        "Members",
        "Member Details",
        "Payment Status",
        "Registration Status",
        "Transaction ID",
      ],


      ...exportData.map((t)=>[

        t.teamCode,

        t.teamName,

        t.category,

        t.institution,

        t.memberCount,
        
        t.members
          .map(
            (m)=>
            `${m.name} - T-Shirt: ${m.tshirtSize}`
          )
          .join(" | "),

        t.paymentStatus,

        t.registrationStatus,

        t.transactionId,

      ])

    ];



    const csv =
      csvRows
        .map(row =>
          row
            .map(
              value =>
                `"${String(value ?? "").replace(/"/g,'""')}"`
            )
            .join(",")
        )
        .join("\n");



    return new NextResponse(csv,{

      headers:{

        "Content-Type":
          "text/csv",

        "Content-Disposition":
          "attachment; filename=codecarnival-teams.csv",

      },

    });



  } catch(err){

    console.error(
      "Export error:",
      err
    );


    return NextResponse.json(
      {
        error:"Export failed",
      },
      {
        status:500,
      }
    );

  }
}