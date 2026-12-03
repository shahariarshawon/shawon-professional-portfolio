"use client";

import { useEffect, useState } from "react";

export function PageLoader() {
  const [phase, setPhase] = useState<"active" | "closing" | "done">("active");

  useEffect(() => {
    try {
      if (window.sessionStorage.getItem("shawon-loaded") === "1") {
        document.documentElement.classList.add("loader-done");
        return;
      }
      window.sessionStorage.setItem("shawon-loaded", "1");
    } catch {
      // Ignore sessionStorage restrictions
    }

    let finishTimer: number | undefined;
    const dismiss = () => {
      setPhase("closing");
      finishTimer = window.setTimeout(() => {
        document.documentElement.classList.add("loader-done");
        setPhase("done");
      }, 280);
    };

    if (document.readyState === "complete") {
      const raf = window.requestAnimationFrame(dismiss);
      return () => {
        window.cancelAnimationFrame(raf);
        if (finishTimer) window.clearTimeout(finishTimer);
      };
    }

    const onLoad = () => dismiss();
    window.addEventListener("load", onLoad, { once: true });
    // Safety cap if a subresource stalls
    const fallbackTimer = window.setTimeout(dismiss, 1200);

    return () => {
      window.removeEventListener("load", onLoad);
      window.clearTimeout(fallbackTimer);
      if (finishTimer) window.clearTimeout(finishTimer);
    };
  }, []);

  if (phase === "done") {
    return null;
  }

  return (
    <div
      className="page-loader"
      data-closing={phase === "closing" ? "true" : "false"}
      role="status"
      aria-live="polite"
      aria-label="Loading portfolio"
    >
      <div className="w-44 space-y-3 text-center">
        <p className="text-xs font-bold uppercase tracking-[0.28em] text-highlight">
          SHAWON
        </p>

        <div className="h-px w-full overflow-hidden bg-(--color-border)">
          <div className="page-loader-bar h-full w-full bg-(--color-highlight)" />
        </div>
      </div>
    </div>
  );
}
