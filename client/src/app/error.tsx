"use client";

import { RefreshCcw } from "lucide-react";

type TGlobalErrorProps = {
  error: Error & {
    digest?: string;
  };
  reset: () => void;
};

export default function GlobalError({ error, reset }: TGlobalErrorProps) {
  return (
    <main className="flex min-h-screen items-center justify-center bg-site px-6 py-16">
      <div className="w-full max-w-xl border border-site bg-site p-8 md:p-12">
        <p className="editorial-kicker text-muted">
          <span className="text-highlight">Error /</span> Unexpected State
        </p>

        <h1 className="mt-5 text-3xl font-bold tracking-[-0.03em] text-highlight md:text-4xl">
          Something went wrong.
        </h1>

        <p className="mt-4 text-sm leading-7 text-normal md:text-base">
          An unexpected error occurred while loading this page.
        </p>

        {process.env.NODE_ENV === "development" ? (
          <p className="mt-4 border border-site bg-surface p-4 text-left text-xs text-normal">
            {error.message}
          </p>
        ) : null}

        <button type="button" onClick={reset} className="btn-editorial mt-8">
          <RefreshCcw size={15} strokeWidth={1.75} aria-hidden="true" />
          <span>Try Again</span>
        </button>
      </div>
    </main>
  );
}
