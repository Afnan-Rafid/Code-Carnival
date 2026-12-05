"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Mail, Loader2 } from "lucide-react";

import { BrandLogo } from "@/components/BrandLogo";
import { useToast } from "@/components/Providers";
import { createSupabaseBrowserClient } from "@/lib/supabase/client";


export default function ForgotPasswordPage() {

  const { toast } = useToast();

  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [sent, setSent] = useState(false);



  async function handleSubmit(
    e: React.FormEvent
  ) {

    e.preventDefault();

    setError("");
    setLoading(true);


    try {


      const supabase =
        createSupabaseBrowserClient();


      if (!supabase) {

        throw new Error(
          "Supabase is not configured."
        );

      }



      const { error } =
        await supabase.auth.resetPasswordForEmail(
          email.trim().toLowerCase(),
          {
            redirectTo:
              `${window.location.origin}/reset-password`,
          }
        );



      if (error) {

        throw error;

      }



      setSent(true);


      toast({

        title:"Reset Email Sent",

        description:
          "Check your inbox for password reset link.",

        type:"success",

      });



    }
    catch(err:any){

      setError(
        err.message ||
        "Failed to send reset email."
      );

    }
    finally{

      setLoading(false);

    }

  }





  return (

    <div className="mx-auto flex min-h-[75vh] max-w-md items-center px-4 py-12">


      <div className="w-full rounded-3xl border border-purple-200 bg-white p-7 shadow-xl dark:border-purple-900/50 dark:bg-[#140B29]">


        <div className="mb-6 text-center">

          <BrandLogo size="sm"/>


          <h1 className="mt-4 text-2xl font-black">
            Forgot Password?
          </h1>


          <p className="text-xs text-slate-500">
            Enter your email to receive reset link
          </p>

        </div>




        {
          sent ? (

            <div className="rounded-xl bg-green-50 p-4 text-center text-sm font-semibold text-green-700">

              Reset link sent.
              <br />
              Please check your email inbox.

            </div>


          ) : (


          <form
            onSubmit={handleSubmit}
            className="space-y-4"
          >



            {
              error && (

                <div className="rounded-xl bg-red-50 p-3 text-sm font-semibold text-red-600">

                  {error}

                </div>

              )
            }





            <div className="relative">


              <Mail className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400"/>



              <input

                required

                type="email"

                placeholder="team@college.ac"

                value={email}

                onChange={
                  e=>setEmail(e.target.value)
                }

                className="w-full rounded-xl border bg-purple-50/30 py-3 pl-10 pr-4 text-sm outline-none focus:border-pink-500"

              />


            </div>





            <button

              disabled={loading}

              className="flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-[#54089E] to-[#D926A9] py-3 font-bold text-white disabled:opacity-60"

            >


              {
                loading ?

                <Loader2 className="animate-spin"/>

                :

                "Send Reset Link"

              }


            </button>



          </form>


          )

        }




        <p className="mt-5 text-center text-xs text-gray-500">


          Remember password?


          <Link

            href="/login"

            className="ml-1 font-bold text-pink-600"

          >

            Sign In

          </Link>


        </p>



      </div>


    </div>

  );

}