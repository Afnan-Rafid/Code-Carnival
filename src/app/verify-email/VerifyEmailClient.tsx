"use client";

import React, { useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import {
  MailCheck,
  Loader2,
  CheckCircle2,
} from "lucide-react";

import { BrandLogo } from "@/components/BrandLogo";
import { useToast } from "@/components/Providers";
import { createSupabaseBrowserClient } from "@/lib/supabase/client";


export default function VerifyEmailClient() {

  const router = useRouter();
  const searchParams = useSearchParams();

  const { toast } = useToast();

  const email =
    searchParams.get("email") || "";


  const [checking, setChecking] = useState(false);
  const [verified, setVerified] = useState(false);
  const [error, setError] = useState("");



  const checkVerification = async () => {

    setChecking(true);
    setError("");

    try {

      const supabase =
        createSupabaseBrowserClient();


      if (!supabase) {

        setError(
          "Supabase is not configured."
        );

        return;
      }



      const {
        data: {
          user
        },
        error: userError

      } = await supabase.auth.getUser();



      if (userError || !user) {

        setError(
          "Please open the verification link from your email first."
        );

        return;
      }



      if (user.email_confirmed_at) {


        setVerified(true);


        toast({

          title: "Email Verified!",

          description:
            "Your account is ready.",

          type: "success"

        });



        setTimeout(() => {

          router.replace("/dashboard");
          router.refresh();

        }, 1500);



      } else {


        setError(
          "Email is not verified yet. Please check your inbox."
        );

      }



    } catch (err: any) {


      setError(
        err.message ||
        "Verification failed."
      );


    } finally {

      setChecking(false);

    }

  };



  useEffect(() => {

    checkVerification();

  }, []);



  return (

    <div className="mx-auto flex min-h-[75vh] max-w-md items-center px-4 py-12">

      <div className="w-full rounded-3xl border border-purple-200 bg-white p-7 text-center shadow-xl dark:border-purple-900/50 dark:bg-[#140B29]">


        <BrandLogo size="sm" />


        {
          verified ? (

            <div className="mt-8 flex flex-col items-center gap-3">


              <CheckCircle2 className="h-14 w-14 text-emerald-500" />


              <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white">

                Email Verified!

              </h1>


              <p className="text-sm text-slate-500">

                Redirecting to dashboard...

              </p>


            </div>


          ) : (


            <>


              <MailCheck className="mx-auto mt-8 h-14 w-14 text-[#D926A9]" />


              <h1 className="mt-5 text-2xl font-extrabold text-slate-900 dark:text-white">

                Verify Your Email

              </h1>



              <p className="mt-2 text-sm text-slate-500">

                We sent a verification link to:

                <br />

                <span className="font-bold text-[#D926A9]">

                  {email || "your email"}

                </span>

              </p>




              {
                error && (

                  <div className="mt-5 rounded-xl border border-red-300 bg-red-50 px-4 py-3 text-sm font-semibold text-red-700">

                    {error}

                  </div>

                )
              }




              <button

                onClick={checkVerification}

                disabled={checking}

                className="mt-6 flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-[#54089E] to-[#D926A9] py-3 font-bold text-white shadow-lg disabled:opacity-60"

              >

                {
                  checking ? (

                    <>

                      <Loader2 className="h-4 w-4 animate-spin" />

                      Checking...

                    </>


                  ) : (

                    "I Have Verified My Email"

                  )
                }


              </button>




              <p className="mt-5 text-xs text-slate-500">

                Didn't receive email? Check spam folder.

              </p>


            </>

          )
        }


      </div>

    </div>

  );

}