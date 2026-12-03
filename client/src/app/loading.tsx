export default function Loading() {
  return (
    <main
      className="flex min-h-screen items-center justify-center bg-site px-6"
      role="status"
      aria-live="polite"
      aria-label="Loading page"
    >
      <div className="w-44 space-y-3 text-center">
        <p className="text-xs font-bold uppercase tracking-[0.28em] text-highlight">
          SHAWON
        </p>

        <div className="h-px w-full overflow-hidden bg-(--color-border)">
          <div className="page-loader-bar h-full w-full bg-(--color-highlight)" />
        </div>
      </div>
    </main>
  );
}
