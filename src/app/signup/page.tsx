"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Loader2, Mail, Lock, User } from "lucide-react";

import { BrandLogo } from "@/components/BrandLogo";
import { useToast } from "@/components/Providers";
import { createSupabaseBrowserClient } from "@/lib/supabase/client";


export default function SignupPage() {

  const router = useRouter();
  const { toast } = useToast();


  const [name,setName] = useState("");
  const [email,setEmail] = useState("");
  const [password,setPassword] = useState("");

  const [loading,setLoading] = useState(false);
  const [error,setError] = useState("");



  const handleSignup = async (
    e:React.FormEvent
  ) => {

    e.preventDefault();

    setError("");



    const cleanEmail = email.trim();


    if(password.length < 8){

      setError(
        "Password must be at least 8 characters."
      );

      return;

    }


    if(!/[A-Z]/.test(password)){

      setError(
        "Password must contain at least one uppercase letter."
      );

      return;

    }


    if(!/[a-z]/.test(password)){

      setError(
        "Password must contain at least one lowercase letter."
      );

      return;

    }


    if(!/[0-9]/.test(password)){

      setError(
        "Password must contain at least one number."
      );

      return;

    }


    if(!/[!@#$%^&*]/.test(password)){

      setError(
        "Password must contain at least one special character."
      );

      return;

    }



    const supabase =
      createSupabaseBrowserClient();



    if(!supabase){

      setError(
        "Supabase authentication is not configured."
      );

      return;

    }



    setLoading(true);



    try{


      const {
        data,
        error:signupError

      } = await supabase.auth.signUp({

        email:cleanEmail,

        password,


        options:{

          data:{
            name:name.trim(),
          },


          emailRedirectTo:
          `${window.location.origin}/auth/callback`

        }

      });



      if(signupError){

        console.error(
          "SIGNUP ERROR:",
          signupError
        );


        setError(
          signupError.message
        );

        return;

      }



      toast({

        title:
        "Account Created!",

        description:
        data.session
        ?
        "Account created successfully."
        :
        "Check your email and verify your account.",

        type:"success"

      });



      router.push(
        `/verify-email?email=${encodeURIComponent(cleanEmail)}`
      );



    }

    catch(err:any){

      console.error(err);

      setError(
        err.message ||
        "Something went wrong. Please try again."
      );

    }


    finally{

      setLoading(false);

    }


  };





  return (

    <div className="mx-auto flex min-h-[75vh] max-w-md items-center px-4 py-12">


      <div className="w-full rounded-3xl border border-purple-200 bg-white p-7 shadow-xl dark:border-purple-900/50 dark:bg-[#140B29]">



        <div className="mb-6 text-center">


          <BrandLogo size="sm"/>


          <h1 className="mt-4 text-2xl font-extrabold text-slate-900 dark:text-white">

            Create Account

          </h1>


          <p className="mt-1 text-sm text-slate-500">

            Join CodeCarnival 1.0

          </p>


        </div>




        {
          error &&

          <div className="mb-4 rounded-xl border border-red-300 bg-red-50 px-4 py-3 text-sm font-semibold text-red-700">

            {error}

          </div>

        }




        <form
          onSubmit={handleSignup}
          className="space-y-4"
        >




          <div>

            <label className="mb-1 block text-xs font-semibold">

              Full Name

            </label>


            <div className="relative">


              <User className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"/>


              <input

                required

                value={name}

                onChange={
                  e=>setName(e.target.value)
                }


                placeholder="Your name"


                className="w-full rounded-xl border border-purple-200 py-3 pl-10 pr-4 text-sm outline-none focus:border-[#D926A9] dark:bg-[#1C1138] dark:text-white"

              />


            </div>

          </div>







          <div>


            <label className="mb-1 block text-xs font-semibold">

              Email Address

            </label>


            <div className="relative">


              <Mail className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"/>


              <input

                required

                type="email"

                value={email}

                onChange={
                  e=>setEmail(e.target.value)
                }


                placeholder="you@example.com"


                className="w-full rounded-xl border border-purple-200 py-3 pl-10 pr-4 text-sm outline-none focus:border-[#D926A9] dark:bg-[#1C1138] dark:text-white"


              />


            </div>


          </div>






          <div>


            <label className="mb-1 block text-xs font-semibold">

              Password

            </label>



            <div className="relative">


              <Lock className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"/>


              <input

                required

                type="password"

                value={password}

                onChange={
                  e=>setPassword(e.target.value)
                }


                placeholder="Minimum 8 characters"


                className="w-full rounded-xl border border-purple-200 py-3 pl-10 pr-4 text-sm outline-none focus:border-[#D926A9] dark:bg-[#1C1138] dark:text-white"


              />


            </div>
              {/* Password Requirement */}

              <div className="mt-2 text-xs text-slate-500 dark:text-slate-400">

                <p>Password must contain:</p>

                <ul className="mt-1 space-y-1">

                  <li className={password.length >= 8 ? "text-green-600" : ""}>
                    ✓ Minimum 8 characters
                  </li>

                  <li className={/[A-Z]/.test(password) ? "text-green-600" : ""}>
                    ✓ One uppercase letter
                  </li>

                  <li className={/[a-z]/.test(password) ? "text-green-600" : ""}>
                    ✓ One lowercase letter
                  </li>

                  <li className={/[0-9]/.test(password) ? "text-green-600" : ""}>
                    ✓ One number
                  </li>

                  <li className={/[!@#$%^&*]/.test(password) ? "text-green-600" : ""}>
                    ✓ One special character
                  </li>

                </ul>

              </div>

          </div>







          <button

            disabled={loading}

            className="flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-[#54089E] to-[#D926A9] py-3 font-bold text-white shadow-lg disabled:opacity-60"

          >

            {
              loading
              ?

              <>
                <Loader2 className="h-4 w-4 animate-spin"/>
                Creating...
              </>

              :

              "Create Account"

            }


          </button>




        </form>






        <p className="mt-5 text-center text-sm text-slate-500">


          Already have an account?{" "}


          <Link
            href="/login"
            className="font-bold text-[#D926A9]"
          >

            Login

          </Link>


        </p>



      </div>



    </div>

  );

}