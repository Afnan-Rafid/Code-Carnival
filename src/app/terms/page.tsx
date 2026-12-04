import React from "react";

export default function TermsPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
      <h1 className="text-3xl font-extrabold text-slate-900 dark:text-white">
        Terms & Conditions
      </h1>
      <p className="mt-2 text-xs text-slate-500">
        CodeCarnival 1.0 • 9 January 2027 • 71 Auditorium, Daffodil Plaza
      </p>
      <div className="mt-6 space-y-4 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
        <p>
          By registering a team for CodeCarnival 1.0, all team members and
          coaches agree to abide by the official Contest Rules & Regulations and
          the decisions of the Judging Panel.
        </p>
        <p>
          Registration fees (BDT 800 / 1,200 / 1,500) are non-refundable once
          payment is verified, though team member edits are permitted through
          the Participant Dashboard prior to 20 December 2026.
        </p>
        <p>
          Any violation of fair-play rules, plagiarism, or misconduct at the
          venue may result in immediate disqualification without refund.
        </p>
      </div>
    </div>
  );
}
