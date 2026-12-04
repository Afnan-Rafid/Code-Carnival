"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import {
  Loader2,
  LogOut,
  Users,
  FileText,
  CreditCard,
  CheckCircle2,
} from "lucide-react";


interface Member {
  id: number;
  memberOrder: number;
  name: string;
  email: string;
  phone?: string;
  language?: string;
}


interface Team {

  id:number;

  teamCode:string;

  generatedTeamId?:string | null;

  teamName:string;

  category:string;

  institution:string;

  paymentStatus:string;

  registrationStatus:string;

  paymentScreenshot?:string | null;

  members:Member[];

}



export default function DashboardPage(){

const router = useRouter();


const [loading,setLoading]=useState(true);

const [team,setTeam]=useState<Team|null>(null);





useEffect(()=>{


async function loadTeam(){

try{


const res = await fetch(
"/api/participant/team",
{
cache:"no-store"
}
);



if(res.status===401){

router.push("/login");

return;

}




const data = await res.json();



if(!res.ok){

console.error(data.error);

setLoading(false);

return;

}



setTeam(data.team);



}

catch(err){

console.error(
"Dashboard error:",
err
);


}

finally{

setLoading(false);

}


}



loadTeam();


},[router]);








async function logout(){


await fetch(
"/api/auth/logout",
{
method:"POST"
}
);


router.push("/login");

router.refresh();


}







if(loading){

return (

<div className="flex min-h-screen items-center justify-center">

<Loader2 className="h-8 w-8 animate-spin text-purple-600"/>

</div>

);

}






if(!team){

return (

<div className="mx-auto max-w-xl p-10 text-center">


<h1 className="text-2xl font-bold">

No Team Found

</h1>


<p className="mt-2 text-gray-500">

Your registration information is not available.

Please contact support.

</p>


</div>

);

}






return (

<div className="mx-auto max-w-5xl space-y-6 px-4 py-8">






{/* Header */}


<div className="flex flex-wrap items-center justify-between gap-4 rounded-3xl bg-white p-6 shadow dark:bg-[#140B29]">


<div>


<p className="text-sm text-gray-500">

Welcome Team

</p>



<h1 className="text-3xl font-black">

{team.teamName}

</h1>



<p className="mt-2 text-sm">

Team ID:

{" "}

<b>

{team.generatedTeamId || team.teamCode}

</b>

</p>



</div>





<button

onClick={logout}

className="flex items-center gap-2 rounded-xl bg-red-500 px-4 py-2 font-bold text-white"

>

<LogOut size={18}/>

Logout

</button>




</div>









{/* Status Cards */}


<div className="grid gap-4 md:grid-cols-3">


<div className="rounded-2xl bg-purple-100 p-5">


<p className="text-sm text-gray-600 dark:text-gray-400">
  Registration Status
</p>

<h2 className="mt-2 font-black capitalize text-purple-700 dark:text-purple-400">
  {team.registrationStatus}
</h2>


</div>





<div className="rounded-2xl bg-green-100 p-5">


<p className="text-sm text-gray-600 dark:text-gray-400">
  Payment Status
</p>

<h2 className="mt-2 font-black capitalize text-green-700 dark:text-green-400">
  {team.paymentStatus}
</h2>


</div>





<div className="rounded-2xl bg-blue-100 p-5">


<p className="text-sm text-gray-600 dark:text-gray-400">
  Category
</p>

<h2 className="mt-2 font-black text-blue-700 dark:text-blue-400">
  {team.category}
</h2>


</div>



</div>







{/* Team Details */}



<div className="rounded-3xl bg-white p-6 shadow dark:bg-[#140B29]">


<h2 className="flex items-center gap-2 text-xl font-black">


<Users/>

Team Members


</h2>





<div className="mt-5 space-y-3">



{

team.members?.map((member)=>(


<div

key={member.id}

className="rounded-xl border p-4"

>



<div className="flex items-center justify-between">


<b>

Member {member.memberOrder}

</b>



<CheckCircle2

size={16}

className="text-green-600"

/>


</div>




<h3 className="mt-2 font-bold">

{member.name}

</h3>



<p className="text-sm text-gray-500">

{member.email}

</p>




{

member.phone &&

<p className="text-sm">

Phone: {member.phone}

</p>

}




{

member.language &&

<p className="text-sm">

Language: {member.language}

</p>

}





</div>


))


}



</div>



</div>









{/* Payment */}



<div className="rounded-3xl bg-white p-6 shadow dark:bg-[#140B29]">


<h2 className="flex items-center gap-2 text-xl font-black">


<CreditCard/>

Payment


</h2>



<div className="mt-4">


<p>

Status:

<b className="ml-2">

{team.paymentStatus}

</b>

</p>





{

team.paymentScreenshot &&

<a

href={team.paymentScreenshot}

target="_blank"

className="mt-4 inline-flex items-center gap-2 rounded-xl bg-purple-600 px-4 py-2 text-white"

>


<FileText size={16}/>

View Payment Slip


</a>

}



</div>



</div>







</div>


);


}