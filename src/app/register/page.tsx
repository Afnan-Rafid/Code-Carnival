"use client";

import React, { Suspense, useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import {
  Loader2,
  UserPlus,
  Users,
  CreditCard,
  Upload,
  ShieldCheck,
} from "lucide-react";

import { useToast } from "@/components/Providers";
import { createSupabaseBrowserClient } from "@/lib/supabase/client";


interface MemberForm {
  name: string;
  email: string;
  phone: string;
  studentId: string;
  department: string;
  semester: string;
  language: string;
  tshirtSize: string;
}


const emptyMember = (): MemberForm => ({
  name: "",
  email: "",
  phone: "",
  studentId: "",
  department: "",
  semester: "",
  language: "C++",
  tshirtSize: "L",
});



function RegisterForm(){

const router = useRouter();

const {toast}=useToast();

const supabase = createSupabaseBrowserClient();

const [loading,setLoading]=useState(false);




useEffect(() => {

  async function checkRegistration(){

    if(!supabase) return;


    const {
      data:{
        user
      }
    } = await supabase.auth.getUser();


    if(!user){
      router.replace("/login");
      return;
    }


    const {data: profile} =
      await supabase
      .from("profiles")
      .select("id")
      .eq("user_id", user.id)
      .single();


    if(!profile) return;


    const {data: team} =
      await supabase
      .from("teams")
      .select("id")
      .eq("captain_id", profile.id)
      .maybeSingle();



    if(team){
      router.replace("/dashboard");
    }


  }


  checkRegistration();


},[router]);



const [error,setError]=useState("");



/* TEAM DATA */

const [teamName,setTeamName]=useState("");

const [institution,setInstitution]=useState("");

const [category,setCategory]=useState(
"Polytechnic"
);





/* MEMBERS */

const [member1,setMember1]=useState<MemberForm>(
emptyMember()
);


const [member2,setMember2]=useState<MemberForm>(
emptyMember()
);


const [member3,setMember3]=useState<MemberForm>(
emptyMember()
);



const [teamSize,setTeamSize]=useState(3);



/* PAYMENT */

const [paymentMethod,setPaymentMethod]=useState(
"bKash"
);

const [transactionId,setTransactionId]=useState("");

const [paymentFile,setPaymentFile]=useState<File|null>(
null
);





async function handleRegister(
e:React.FormEvent
){

e.preventDefault();

setError("");

setLoading(true);



try{

let paymentScreenshotUrl = null;

if (paymentFile) {

  const fileName =
    `${Date.now()}-${paymentFile.name}`;

  const { data, error } =
    await supabase!
      .storage
      .from("payment-proof")
      .upload(
        fileName,
        paymentFile
      );


  if (error) {
    throw new Error(error.message);
  }


  paymentScreenshotUrl =
    supabase!
      .storage
      .from("payment-proof")
      .getPublicUrl(data.path)
      .data
      .publicUrl;

}


const response = await fetch("/api/auth/register", {
  method:"POST",
  headers:{
    "Content-Type":"application/json",
  },
  body:JSON.stringify({

      fullName: member1.name,
      email: member1.email,

      teamName,

      category,

      institution,

      memberCount:teamSize,

      feeAmount:
        teamSize === 1
        ? 800
        : teamSize === 2
        ? 1200
        : 1500,


      paymentMethod,

      transactionId,
      paymentScreenshot:
        paymentScreenshotUrl,


      members:[
        member1,
        ...(teamSize >= 2 ? [member2] : []),
        ...(teamSize === 3 ? [member3] : []),
      ],

  })
});


const result = await response.json();


if(!response.ok){

throw new Error(
result.error || "Registration failed"
);

}


/*
========================
SUCCESS
========================
*/


toast({

title:
"Registration Complete",

description:
"Your team has been created",

type:"success"

});

await new Promise(resolve => setTimeout(resolve, 300));
router.refresh();

router.push("/dashboard");



}
catch(err:any){

console.log(err);

setError(
err.message ||
"Registration failed"
);


}
finally{

setLoading(false);

}



}

return (

<div className="mx-auto max-w-5xl px-4 py-12">

<form
onSubmit={handleRegister}
className="space-y-7"
>


{error && (
<div className="rounded-xl border border-red-300 bg-red-50 p-4 text-sm text-red-700">
{error}
</div>
)}




{/* TEAM INFORMATION */}

<div className="rounded-3xl border border-purple-200 bg-white p-6 shadow dark:border-purple-900/50 dark:bg-[#140B29]">

<div className="mb-5 flex items-center gap-2">

<Users className="text-purple-600"/>

<h2 className="text-xl font-bold text-slate-900 dark:text-white">
Team Information
</h2>

</div>



<div className="grid gap-4 md:grid-cols-2">


<input
required
placeholder="Team Name"
value={teamName}
onChange={
e=>setTeamName(e.target.value)
}
className="input"
/>



<input
required
placeholder="Institution"
value={institution}
onChange={
e=>setInstitution(e.target.value)
}
className="input"
/>



<select

value={category}

onChange={
e=>setCategory(e.target.value)
}

className="input"

>

<option>
Polytechnic
</option>

<option>
School
</option>


</select>






</div>





<div className="mt-5">

<p className="mb-2 font-semibold text-slate-900 dark:text-white">
Team Size
</p>


<div className="flex gap-3">


{[1,2,3].map(size=>(

<button

type="button"

key={size}

onClick={()=>
setTeamSize(size)
}

className={`rounded-xl border px-5 py-2 transition ${
  teamSize === size
    ? "border-purple-600 bg-purple-600 text-white"
    : "border-purple-200 bg-white text-slate-700 hover:bg-purple-50 dark:border-purple-800 dark:bg-[#1C1138] dark:text-white dark:hover:bg-purple-900/30"
}`}

>

{size} Member

</button>


))}


</div>

</div>


</div>









{/* MEMBER COMPONENT */}


{[
{
title:"Member 1 (Captain)",
data:member1,
set:setMember1
},

...(teamSize>=2?
[
{
title:"Member 2",
data:member2,
set:setMember2
}
]:[]),


...(teamSize===3?
[
{
title:"Member 3",
data:member3,
set:setMember3
}
]:[])

].map((item,index)=>(


<div
key={index}
className="rounded-3xl border border-purple-200 bg-white p-6 shadow dark:border-purple-900/50 dark:bg-[#140B29]"
>


<h2 className="mb-5 text-xl font-bold text-slate-900 dark:text-white">

{item.title}

</h2>



<div className="grid gap-4 md:grid-cols-2">


<input

required

placeholder="Full Name"

value={item.data.name}

onChange={
e=>
item.set({
...item.data,
name:e.target.value
})
}

className="input"

/>





<input

required

type="email"

placeholder="Email"

value={item.data.email}

onChange={
e=>
item.set({
...item.data,
email:e.target.value
})
}

className="input"

/>





<input

required

placeholder="Phone"

value={item.data.phone}

onChange={
e=>
item.set({
...item.data,
phone:e.target.value
})
}

className="input"

/>





<input

required

placeholder="Student ID"

value={item.data.studentId}

onChange={
e=>
item.set({
...item.data,
studentId:e.target.value
})
}

className="input"

/>





<input

required

placeholder="Department"

value={item.data.department}

onChange={
e=>
item.set({
...item.data,
department:e.target.value
})
}

className="input"

/>





<input

required

placeholder="Semester/Class"

value={item.data.semester}

onChange={
e=>
item.set({
...item.data,
semester:e.target.value
})
}

className="input"

/>




<select

value={item.data.language}

onChange={
e=>
item.set({
...item.data,
language:e.target.value
})
}

className="input"

>

<option>
C++
</option>

<option>
C
</option>

<option>
Java
</option>

<option>
Python
</option>


</select>





<select

value={item.data.tshirtSize}

onChange={
e=>
item.set({
...item.data,
tshirtSize:e.target.value
})
}

className="input"

>


<option>
S
</option>

<option>
M
</option>

<option>
L
</option>

<option>
XL
</option>

<option>
XXL
</option>


</select>



</div>


</div>


))}



{/* PAYMENT SECTION */}

<div className="rounded-3xl border border-purple-200 bg-white p-6 shadow dark:border-purple-900/50 dark:bg-[#140B29]">

  <div className="mb-5 flex items-center gap-2">
    <CreditCard className="text-purple-600"/>

    <h2 className="text-xl font-bold text-slate-900 dark:text-white">
      Payment Verification
    </h2>
  </div>


  {/* Payment Instruction */}

  <div className="mb-6 rounded-2xl border border-purple-200 bg-purple-50 p-4 dark:border-purple-800 dark:bg-purple-950/30">

    <h3 className="mb-3 font-bold text-[#54089E] dark:text-fuchsia-300">
      Payment Instructions
    </h3>


    <div className="space-y-3 text-sm text-slate-700 dark:text-slate-300">

      <p>
        Registration Fee:
        <span className="ml-1 font-bold">
          {teamSize === 1
            ? "BDT 800"
            : teamSize === 2
            ? "BDT 1200"
            : "BDT 1500"}
        </span>
      </p>


      <div className="rounded-xl bg-white p-3 dark:bg-[#1C1138]">

        <p className="font-bold text-pink-600">
          bKash (Send Money)
        </p>

        <p className="mt-1">
          Number: 
          <span className="ml-1 font-semibold">
            01XXXXXXXXX
          </span>
        </p>

      </div>



      <div className="rounded-xl bg-white p-3 dark:bg-[#1C1138]">

        <p className="font-bold text-pink-600">
          Nagad (Send Money)
        </p>

        <p className="mt-1">
          Number:
          <span className="ml-1 font-semibold">
            01XXXXXXXXX
          </span>
        </p>

      </div>


      <p className="text-xs text-slate-500 dark:text-slate-400">
        Payment করার পর Transaction ID এবং Screenshot submit করুন।
      </p>


    </div>

  </div>



  <div className="grid gap-4 md:grid-cols-2">


    <select
      value={paymentMethod}
      onChange={
        e=>setPaymentMethod(e.target.value)
      }
      className="input"
    >

      <option value="bKash">
        bKash
      </option>

      <option value="Nagad">
        Nagad
      </option>

    </select>



    <input
      required
      placeholder="bKash/Nagad Transaction ID"
      value={transactionId}
      onChange={
        e=>setTransactionId(e.target.value)
      }
      className="input"
    />


  </div>
{/* Payment Screenshot Upload */}

  <div className="mt-5">

    <label className="mb-2 block font-semibold text-slate-900 dark:text-white">
      Payment Screenshot
    </label>


    <div className="rounded-xl border-2 border-dashed border-purple-200 p-6 text-center dark:border-purple-800">

      <Upload className="mx-auto mb-2 text-purple-600"/>


      <input
        type="file"
        accept="image/*"
        required
        onChange={
          e =>
            setPaymentFile(
              e.target.files?.[0] || null
            )
        }
        className="block w-full text-sm"
      />


      {
        paymentFile && (

          <p className="mt-2 text-sm text-green-600">
            {paymentFile.name}
          </p>

        )
      }


    </div>

  </div>

</div>






{/* TERMS */}

<div className="rounded-3xl border border-purple-200 bg-white p-6 shadow dark:border-purple-900/50 dark:bg-[#140B29]">


<label className="flex gap-3">


<input

type="checkbox"

required

className="mt-1"

/>


<span className="text-sm text-slate-700 dark:text-slate-300">

I agree with CodeCarnival 1.0 rules and regulations.

</span>


</label>



</div>







{/* SUBMIT */}


<button

disabled={loading}

type="submit"

className="flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-purple-700 to-pink-600 py-3 font-bold text-white disabled:opacity-50"

>


{
loading ?

<Loader2 className="animate-spin"/>

:

<UserPlus/>

}


{
loading
?
"Registering..."
:
"Complete Registration"
}


</button>




</form>

</div>


);



}






export default function RegisterPage(){

return(

<Suspense>

<RegisterForm/>

</Suspense>

)

}