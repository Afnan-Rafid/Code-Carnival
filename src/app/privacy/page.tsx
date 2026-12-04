import React from "react";

export default function PrivacyPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
      <h1 className="text-3xl font-extrabold text-slate-900 dark:text-white">
        Privacy Policy
      </h1>
      <p className="mt-2 text-xs text-slate-500">
        CodeCarnival 1.0 • Daffodil Polytechnic Institute & DPI-CPC
      </p>
      <div className="mt-6 space-y-4 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
        <p>
          CodeCarnival 1.0 collects contestant registration data (names, student
          IDs, institutional affiliation, contact emails/phones, and payment
          verification details) solely to organize, verify, and administer the
          National Inter Polytechnic & School Programming Contest.
        </p>
        <p>
          Payment screenshots and Transaction IDs are inspected exclusively by
          authorized organizing committee administrators and are never shared
          with third parties.
        </p>
        <p>
          Public directories only display approved team names, institutions,
          categories, and reference codes. Contact head.computer@dpi.ac for any
          data correction requests.
        </p>
      </div>
    </div>
  );
}
