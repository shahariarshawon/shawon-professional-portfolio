import { ArrowLeft } from "lucide-react";
import Link from "next/link";

export default function NotFound() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-site px-6 py-16">
      <div className="w-full max-w-xl border border-site bg-site p-8 md:p-12">
        <p className="editorial-kicker tabular-nums text-muted">
          <span className="text-highlight">404 /</span> Page Not Found
        </p>

        <h1 className="mt-5 text-4xl font-bold tracking-[-0.03em] text-highlight md:text-5xl">
          This page could not be found.
        </h1>

        <p className="mt-4 text-sm leading-7 text-normal md:text-base">
          The page you are looking for may have been moved, removed, or does not
          exist.
        </p>

        <Link href="/" className="btn-editorial mt-8">
          <ArrowLeft size={15} strokeWidth={1.75} aria-hidden="true" />
          <span>Back to Home</span>
        </Link>
      </div>
    </main>
  );
}
