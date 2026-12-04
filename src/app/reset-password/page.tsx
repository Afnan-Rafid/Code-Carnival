"use client";

import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Lock, Loader2, CheckCircle2 } from "lucide-react";

import { BrandLogo } from "@/components/BrandLogo";
import { useToast } from "@/components/Providers";
import { createSupabaseBrowserClient } from "@/lib/supabase/client";

export default function ResetPasswordPage() {
  const router = useRouter();
  const { toast } = useToast();

  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [loading, setLoading] = useState(false);
  const [sessionReady, setSessionReady] = useState(false);

  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);


  useEffect(() => {

    const supabase = createSupabaseBrowserClient();

    if (!supabase) {
      setError("Supabase is not configured.");
      return;
    }


    const checkSession = async () => {

      const {
        data: {
          session
        }
      } = await supabase.auth.getSession();


      if (session) {
        setSessionReady(true);
      }

    };


    checkSession();


    const {
      data: listener
    } = supabase.auth.onAuthStateChange(
      (event, session) => {

        if (
          event === "PASSWORD_RECOVERY" ||
          session
        ) {
          setSessionReady(true);
        }

      }
    );


    return () => {
      listener.subscription.unsubscribe();
    };


  }, []);





  const handleResetPassword = async (
    e: React.FormEvent
  ) => {

    e.preventDefault();

    setError("");


    if (!sessionReady) {
      setError(
        "Invalid or expired reset link."
      );
      return;
    }


    if (password.length < 6) {
      setError(
        "Password must be at least 6 characters."
      );
      return;
    }


    if (password !== confirmPassword) {
      setError(
        "Passwords do not match."
      );
      return;
    }



    const supabase = createSupabaseBrowserClient();


    if (!supabase) {
      setError(
        "Supabase is not configured."
      );
      return;
    }



    setLoading(true);



    try {


      const {
        error: updateError
      } = await supabase.auth.updateUser({
        password
      });



      if (updateError) {
        throw updateError;
      }



      setSuccess(true);



      toast({
        title: "Password Updated!",
        description:
          "Your password has been changed successfully.",
        type: "success",
      });



      setTimeout(() => {

        router.replace("/login");
        router.refresh();

      }, 2500);



    } catch (err: any) {


      setError(
        err.message ||
        "Failed to update password."
      );


    } finally {

      setLoading(false);

    }


  };







  return (

    <div className="mx-auto flex min-h-[75vh] max-w-md items-center px-4 py-12">


      <div className="w-full rounded-3xl border border-purple-200 bg-white p-7 shadow-xl dark:border-purple-900/50 dark:bg-[#140B29]">


        <div className="mb-6 text-center">

          <BrandLogo size="sm"/>


          <h1 className="mt-4 text-2xl font-extrabold text-slate-900 dark:text-white">
            Reset Password
          </h1>


          <p className="text-xs text-slate-500">
            Create a new password for your account
          </p>


        </div>





        {error && (

          <div className="mb-4 rounded-xl border border-red-300 bg-red-50 p-3 text-sm font-semibold text-red-600">

            {error}

          </div>

        )}





        {
          success ? (

            <div className="flex flex-col items-center gap-3 rounded-xl bg-green-50 p-5 text-center">

              <CheckCircle2 className="h-10 w-10 text-green-600"/>


              <p className="font-bold text-green-700">
                Password changed successfully
              </p>


              <p className="text-xs text-gray-500">
                Redirecting to login...
              </p>


            </div>


          ) : (


          <form
            onSubmit={handleResetPassword}
            className="space-y-4"
          >



            <div>

              <label className="mb-1 block text-sm font-semibold">
                New Password
              </label>


              <div className="relative">

                <Lock className="absolute left-3 top-3 h-4 w-4 text-gray-400"/>


                <input

                  required

                  type="password"

                  value={password}

                  onChange={
                    e=>setPassword(e.target.value)
                  }

                  placeholder="••••••••"

                  className="w-full rounded-xl border border-purple-200 py-3 pl-10 pr-3 outline-none focus:border-purple-600"

                />

              </div>

            </div>





            <div>

              <label className="mb-1 block text-sm font-semibold">
                Confirm Password
              </label>


              <div className="relative">


                <Lock className="absolute left-3 top-3 h-4 w-4 text-gray-400"/>


                <input

                  required

                  type="password"

                  value={confirmPassword}

                  onChange={
                    e=>setConfirmPassword(e.target.value)
                  }

                  placeholder="••••••••"

                  className="w-full rounded-xl border border-purple-200 py-3 pl-10 pr-3 outline-none focus:border-purple-600"

                />


              </div>

            </div>






            <button

              type="submit"

              disabled={
                loading || !sessionReady
              }

              className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-purple-700 to-pink-600 py-3 font-bold text-white disabled:opacity-50"

            >


              {
                loading ?

                <Loader2 className="animate-spin"/>

                :

                "Update Password"

              }


            </button>



            {
              !sessionReady &&

              <p className="text-center text-xs text-red-500">
                Waiting for recovery session...
              </p>

            }



          </form>


          )

        }



      </div>


    </div>


  );

}