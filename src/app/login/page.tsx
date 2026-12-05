"use client";

import React, { Suspense, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

import {
  Lock,
  LogIn,
  Mail,
  Loader2,
} from "lucide-react";

import { BrandLogo } from "@/components/BrandLogo";
import { useToast } from "@/components/Providers";


function LoginForm(){

const router = useRouter();

const {toast}=useToast();


const [email,setEmail]=useState("");

const [password,setPassword]=useState("");

const [loading,setLoading]=useState(false);

const [checkingAuth,setCheckingAuth]=useState(true);

const [error,setError]=useState("");




// Already logged in check
useEffect(()=>{


async function checkSession(){

try{


const res = await fetch(
"/api/auth/session"
);


const data = await res.json();



if(data.user){


if(data.user.role==="admin"){

  router.replace("/admin");

}
else{

  if(data.user.teamId){

    router.replace("/dashboard");

  }
  else{

    router.replace("/");

  }

}


return;


}



}
catch(err){

console.error(
"Session check failed:",
err
);

}



setCheckingAuth(false);


}



checkSession();


},[router]);







async function handleSubmit(
e:React.FormEvent
){

e.preventDefault();

setLoading(true);
setError("");



try{


const res = await fetch(
"/api/auth/login",
{
method:"POST",

headers:{
"Content-Type":"application/json"
},

body:JSON.stringify({

email:email.trim().toLowerCase(),

password

})

}

);




const data = await res.json();




if(!res.ok){

setError(
data.error || "Login failed"
);

return;

}





toast({

title:"Welcome back!",

description:
data.user?.email
? `Welcome ${data.user.email}`
:"Login successful",

type:"success"

});




if(data.user?.role==="admin"){

  router.replace("/admin");

}

else{

  router.replace("/");

}



router.refresh();



}
catch(err){

console.error(err);

setError(
"Network error while signing in."
);


}

finally{

setLoading(false);

}


}





if(checkingAuth){

return (

<div className="flex min-h-[75vh] items-center justify-center">

<Loader2 className="h-8 w-8 animate-spin text-pink-600"/>

</div>

);

}







return (

<div className="mx-auto flex min-h-[75vh] max-w-md items-center px-4 py-12">


<div className="w-full rounded-3xl border border-purple-200 bg-white p-7 shadow-xl dark:border-purple-900 dark:bg-[#140B29]">


<div className="mb-6 text-center">


<BrandLogo size="sm"/>


<h1 className="mt-4 text-2xl font-black">

Portal Sign In

</h1>


<p className="text-xs text-slate-500">

CodeCarnival 1.0 Portal

</p>


</div>





{
error &&

<div className="mb-4 rounded-xl bg-red-50 p-3 text-xs font-bold text-red-600">

{error}

</div>

}





<form
onSubmit={handleSubmit}
className="space-y-4"
>



<div>


<label className="text-xs font-bold">

Email

</label>


<div className="relative mt-1">


<Mail className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400"/>



<input

required

type="email"

value={email}

onChange={
e=>setEmail(e.target.value)
}

placeholder="team@college.ac"

className="w-full rounded-xl border bg-purple-50/30 py-3 pl-10 pr-4 text-sm outline-none focus:border-pink-500"

/>


</div>


</div>







<div>


<label className="text-xs font-bold">

Password

</label>


<div className="relative mt-1">


<Lock className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400"/>



<input

required

type="password"

value={password}

onChange={
e=>setPassword(e.target.value)
}

placeholder="••••••••"

className="w-full rounded-xl border bg-purple-50/30 py-3 pl-10 pr-4 text-sm outline-none focus:border-pink-500"

/>


</div>


<div className="mb-4 mt-2 flex justify-end">

<Link

href="/forgot-password"

className="text-xs font-semibold text-pink-600 hover:underline"

>

Forgot Password?

</Link>


</div>


</div>







<button

disabled={loading}

className="flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-[#54089E] to-[#D926A9] py-3 font-bold text-white disabled:opacity-60"

>


{
loading ?

<Loader2 className="animate-spin"/>

:

<LogIn/>

}


Sign In


</button>



</form>







<p className="mt-5 text-center text-xs text-gray-500">


New team?


<Link

href="/signup"

className="ml-1 font-bold text-pink-600"

>

Register Here

</Link>


</p>




</div>


</div>

);


}





export default function LoginPage(){

return (

<Suspense fallback={null}>

<LoginForm/>

</Suspense>

);

}