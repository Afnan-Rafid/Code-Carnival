import { Suspense } from "react";
import VerifyEmailClient from "./VerifyEmailClient";

export default function VerifyEmailPage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto flex min-h-[75vh] max-w-md items-center justify-center px-4">
          <div className="rounded-3xl border border-purple-200 bg-white p-8 text-center shadow-xl dark:border-purple-900/50 dark:bg-[#140B29]">
            <p className="font-semibold text-slate-600 dark:text-slate-300">
              Loading verification...
            </p>
          </div>
        </div>
      }
    >
      <VerifyEmailClient />
    </Suspense>
  );
}