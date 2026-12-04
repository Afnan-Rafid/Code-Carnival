"use client";

import React, {
  useCallback,
  useEffect,
  useState,
} from "react";

import {
  Users,
  BarChart3,
  Download,
  FileSpreadsheet,
  LogOut,
  Search,
  Eye,
  CheckCircle,
  XCircle,
  ShieldCheck,
  Loader2,
  X,
  Megaphone,
  Mail,
  Sparkles,
} from "lucide-react";

import Link from "next/link";
import { useRouter } from "next/navigation";

import { useToast } from "@/components/Providers";


interface Member {

 id:number;
 name:string;
 email:string;
 phone:string;
 tshirtSize:string;

}


interface Team {

 id:number;

 teamCode:string;

 generatedTeamId:string|null;

 teamName:string;

 category:string;

 institution:string;

 memberCount:number;

 paymentStatus:string;

 registrationStatus:string;

 transactionId:string;

 captainEmail:string;

 paymentScreenshot:string | null;

 members:Member[];

}



interface Stats {

 totalTeams:number;

 acceptedTeams:number;

 pendingTeams:number;

 rejectedTeams:number;

 totalParticipants:number;

 totalRevenue:number;

}



type Tab =
 | "teams"
 | "stats"
 | "announcements"
 | "sponsors"
 | "email";



export default function AdminPage(){


const router = useRouter();

const {toast}=useToast();



const [loading,setLoading]=useState(true);

const [authorized,setAuthorized]=useState(false);


const [tab,setTab]=useState<Tab>("teams");



const [teams,setTeams]=useState<Team[]>([]);


const [stats,setStats]=useState<Stats|null>(null);



const [selected,setSelected]=useState<Team|null>(null);



const [search,setSearch]=useState("");



const [busy,setBusy]=useState(false);



const loadData=useCallback(async()=>{


try{


const sessionRes =
await fetch("/api/auth/session");


if(!sessionRes.ok){

setAuthorized(false);

return;

}



const sessionData =
await sessionRes.json();



if(
  sessionData.user?.role !== "admin"
){

setAuthorized(false);

return;

}



setAuthorized(true);



const [
teamsRes,
statsRes

]=await Promise.all([

fetch("/api/admin/teams"),

fetch("/api/admin/stats")

]);



const teamsData =
await teamsRes.json();


const statsData =
await statsRes.json();



setTeams(
teamsData.teams || []
);



setStats(
statsData.stats || statsData
);



}

catch(err){

console.log(err);

}

finally{

setLoading(false);

}



},[]);



useEffect(()=>{

loadData();

},[loadData]);





const logout=async()=>{


await fetch(
"/api/auth/logout",
{
method:"POST"
}
);


router.push("/login?role=admin");


};





const filteredTeams =
teams.filter(t=>{


const q=
search.toLowerCase();


return (

t.teamName.toLowerCase().includes(q)

||

t.institution.toLowerCase().includes(q)

||

t.teamCode.toLowerCase().includes(q)

);


});





if(loading){

return (

<div className="p-10">

<Loader2 className="animate-spin"/>

</div>

)

}




if(!authorized){


return (

<div className="mx-auto max-w-md py-20 text-center">


<ShieldCheck className="mx-auto h-12 w-12 text-purple-600"/>


<h1 className="mt-4 text-2xl font-bold">

Admin Login Required

</h1>


<Link

href="/login?role=admin"

className="mt-5 inline-block rounded-xl bg-purple-700 px-5 py-2 text-white"

>

Login

</Link>


</div>

)

}



return (

<div className="mx-auto max-w-7xl space-y-6 px-5 py-8">


{/* HEADER */}

<div className="flex flex-wrap justify-between rounded-3xl border bg-white p-6 dark:bg-[#140B29]">


<div>


<h1 className="text-2xl font-black">

CodeCarnival Admin

</h1>


<p className="text-sm text-slate-500">

Contest Management Panel

</p>


</div>



<div className="flex gap-2">


<a

href="/api/admin/export?format=xlsx"

className="rounded-xl bg-green-600 px-4 py-2 text-sm text-white"

>

<FileSpreadsheet className="inline h-4 w-4"/>

Excel

</a>



<a

href="/api/admin/export?format=csv"

className="rounded-xl bg-purple-700 px-4 py-2 text-sm text-white"

>

<Download className="inline h-4 w-4"/>

CSV

</a>



<button

onClick={logout}

className="rounded-xl bg-red-600 px-4 py-2 text-white"

>

<LogOut className="inline h-4 w-4"/>

</button>


</div>


</div>
      {/* STATS */}

      {stats && (

        <div className="grid grid-cols-2 gap-4 md:grid-cols-5">

          <div className="rounded-2xl border bg-white p-4 dark:bg-[#140B29]">
            <p className="text-xs text-slate-500">
              Total Teams
            </p>
            <h2 className="text-2xl font-black">
              {stats.totalTeams}
            </h2>
          </div>


          <div className="rounded-2xl border bg-white p-4 dark:bg-[#140B29]">
            <p className="text-xs text-slate-500">
              Accepted
            </p>
            <h2 className="text-2xl font-black text-green-600">
              {stats.acceptedTeams}
            </h2>
          </div>


          <div className="rounded-2xl border bg-white p-4 dark:bg-[#140B29]">
            <p className="text-xs text-slate-500">
              Pending
            </p>

            <h2 className="text-2xl font-black text-yellow-600">
              {stats.pendingTeams}
            </h2>

          </div>


          <div className="rounded-2xl border bg-white p-4 dark:bg-[#140B29]">

            <p className="text-xs text-slate-500">
              Participants
            </p>

            <h2 className="text-2xl font-black">
              {stats.totalParticipants}
            </h2>

          </div>


          <div className="rounded-2xl border bg-white p-4 dark:bg-[#140B29]">

            <p className="text-xs text-slate-500">
              Revenue
            </p>

            <h2 className="text-2xl font-black text-purple-600">
              ৳{stats.totalRevenue}
            </h2>

          </div>


        </div>

      )}



      {/* TABS */}


      <div className="flex flex-wrap gap-2 rounded-2xl border bg-white p-3 dark:bg-[#140B29]">


        {
          [
            ["teams","Teams",Users],
            ["stats","Analytics",BarChart3],
            ["announcements","Announcements",Megaphone],
            ["sponsors","Sponsors",Sparkles],
            ["email","Email",Mail],

          ].map(([id,label,Icon]:any)=>(


            <button

            key={id}

            onClick={()=>setTab(id)}

            className={`
            flex items-center gap-2 rounded-xl px-4 py-2 text-sm font-bold transition
            ${
              tab===id
              ?
              "bg-purple-700 text-white"
              :
              "bg-purple-50 text-slate-700 hover:bg-purple-100 dark:bg-[#1C1138] dark:text-white dark:hover:bg-purple-900/40"
            }
            `}

            >

              <Icon size={16}/>

              {label}


            </button>


          ))

        }


      </div>





{/* TEAM TAB */}


{
tab==="teams" && (


<div className="space-y-5 rounded-3xl border bg-white p-6 dark:bg-[#140B29]">



<div className="relative">


<Search className="absolute left-3 top-3 h-4 w-4 text-gray-400"/>


<input

value={search}

onChange={
e=>setSearch(e.target.value)
}

placeholder="Search team..."

className="w-full rounded-xl border py-2 pl-10"

/>


</div>





<div className="overflow-x-auto">


<table className="w-full text-sm">


<thead>

<tr className="border-b">


<th className="p-3 text-left">
Team
</th>


<th>
Category
</th>


<th>
Status
</th>


<th>
Payment
</th>


<th>
Action
</th>


</tr>

</thead>



<tbody>



{
filteredTeams.map(team=>(


<tr
key={team.id}
className="border-b"
>


<td className="p-3">


<div className="font-bold">

{team.teamName}

</div>


<div className="text-xs text-gray-500">

{team.institution}

</div>


<div className="font-mono text-xs">

{team.generatedTeamId || team.teamCode}

</div>


</td>



<td>

{team.category}

</td>



<td>


<span

className={`
rounded px-2 py-1 text-xs
${
team.registrationStatus==="accepted"
?
"bg-green-100 text-green-700"
:
"bg-yellow-100 text-yellow-700"
}

`}

>

{team.registrationStatus}

</span>


</td>



<td>


<span>

{team.paymentStatus}

</span>


</td>




<td>


<button

onClick={()=>setSelected(team)}

className="rounded-lg bg-purple-700 px-3 py-1 text-xs text-white"

>


<Eye className="inline h-3 w-3"/>

View


</button>


</td>


</tr>


))

}



</tbody>


</table>


</div>


</div>


)

}

{/* OTHER TABS */}


{
tab==="stats" && stats && (

<div className="rounded-3xl border bg-white p-6 dark:bg-[#140B29]">

<h2 className="text-xl font-bold">

Analytics Overview

</h2>


<div className="mt-5 grid gap-4 md:grid-cols-3">


<div className="rounded-xl bg-purple-50 p-4 dark:bg-[#1C1138]">

Total Teams

<b className="block text-2xl">

{stats.totalTeams}

</b>

</div>



<div className="rounded-xl bg-green-50 p-4 dark:bg-[#102A1A]">

Accepted Teams

<b className="block text-2xl">

{stats.acceptedTeams}

</b>

</div>



<div className="rounded-xl bg-blue-50 p-4 dark:bg-[#10243A]">

Participants

<b className="block text-2xl">

{stats.totalParticipants}

</b>

</div>



</div>

</div>

)

}





{
tab==="announcements" && (

<div className="rounded-3xl border bg-white p-6 dark:bg-[#140B29]">

<h2 className="text-xl font-bold">

Announcements

</h2>


<p className="mt-3 text-sm text-gray-500">

Manage announcements using

/api/admin/announcements

</p>


</div>

)

}





{
tab==="sponsors" && (

<div className="rounded-3xl border bg-white p-6 dark:bg-[#140B29]">

<h2 className="text-xl font-bold">

Sponsors

</h2>


<p className="mt-3 text-sm text-gray-500">

Manage sponsors using

/api/admin/sponsors

</p>


</div>

)

}





{
tab==="email" && (

<div className="rounded-3xl border bg-white p-6 dark:bg-[#140B29]">

<h2 className="text-xl font-bold">

Email Center

</h2>


<p className="mt-3 text-sm text-gray-500">

Send emails using

/api/admin/email

</p>


</div>

)

}







{/* TEAM MODAL */}



{
selected && (


<div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-5">


<div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl bg-white p-6 dark:bg-[#140B29]">



<div className="flex justify-between">


<div>

<h2 className="text-xl font-black">

{selected.teamName}

</h2>


<p className="text-sm text-gray-500">

{selected.institution}

</p>

</div>



<button

onClick={()=>setSelected(null)}

>

<X/>

</button>


</div>





<div className="mt-5 space-y-3">


<p>

<b>Team ID:</b>

{" "}

{selected.generatedTeamId || selected.teamCode}

</p>



<p>

<b>Category:</b>

{" "}

{selected.category}

</p>



<p>

<b>Captain:</b>

{" "}

{selected.captainEmail}

</p>



<p>

<b>Transaction:</b>

{" "}

{selected.transactionId}

</p>
{
selected.paymentScreenshot && (

<div className="mt-4">

<p className="mb-2 font-bold">
Payment Slip
</p>


<a
href={selected.paymentScreenshot}
target="_blank"
rel="noopener noreferrer"
className="inline-flex items-center rounded-xl bg-purple-700 px-4 py-2 text-white"
>

<Eye className="mr-2 h-4 w-4"/>

View Payment Slip

</a>

</div>

)
}



<h3 className="font-bold mt-4">

Members

</h3>



{

selected.members.map(m=>(


<div

key={m.id}

className="rounded-xl border p-3"

>


<b>{m.name}</b>


<div className="text-xs text-gray-500">

{m.email}

<br/>

{m.phone}

<br />

<b>T-Shirt: {m.tshirtSize}</b>

</div>


</div>


))

}


</div>





<div className="mt-6 flex flex-wrap gap-2">


<button

disabled={busy}

onClick={async()=>{


setBusy(true);


await fetch(

"/api/admin/teams",

{

method:"PATCH",

headers:{
"Content-Type":"application/json"
},


body:JSON.stringify({

action:"verify_payment",

teamId:selected.id

})


}

);


toast({

title:"Payment Verified",

type:"success"

});


setBusy(false);

loadData();


}}

className="rounded-xl bg-blue-600 px-4 py-2 text-white"

>


<CheckCircle className="inline h-4 w-4"/>

Verify Payment


</button>






<button

onClick={async()=>{


await fetch(

"/api/admin/teams",

{

method:"PATCH",

headers:{
"Content-Type":"application/json"
},

body:JSON.stringify({

action:"accept_team",

teamId:selected.id

})


}

);


toast({

title:"Team Accepted",

type:"success"

});


loadData();


}}


className="rounded-xl bg-green-600 px-4 py-2 text-white"

>


Accept


</button>





<button

onClick={async()=>{


await fetch(

"/api/admin/teams",

{

method:"PATCH",

headers:{
"Content-Type":"application/json"
},


body:JSON.stringify({

action:"reject_team",

teamId:selected.id

})


}

);


toast({

title:"Team Rejected",

type:"success"

});


loadData();


}}


className="rounded-xl bg-red-600 px-4 py-2 text-white"

>


Reject


</button>



</div>




</div>


</div>


)

}





</div>

);

}
