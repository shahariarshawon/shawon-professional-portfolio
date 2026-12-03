"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useSyncExternalStore,
} from "react";

export type TThemeMode = "light" | "dark";

const THEME_STORAGE_KEY = "shawon-theme";
const THEME_EVENT = "shawon-theme-change";

type TThemeContextValue = {
  theme: TThemeMode;
  mounted: boolean;
  setTheme: (next: TThemeMode) => void;
  toggleTheme: () => void;
};

const ThemeContext = createContext<TThemeContextValue>({
  theme: "light",
  mounted: false,
  setTheme: () => {},
  toggleTheme: () => {},
});

function readActiveTheme(): TThemeMode {
  if (typeof document === "undefined") {
    return "light";
  }

  return document.documentElement.classList.contains("dark") ? "dark" : "light";
}

function applyThemeToDom(mode: TThemeMode) {
  if (typeof document === "undefined") {
    return;
  }

  const root = document.documentElement;
  root.classList.toggle("dark", mode === "dark");
  root.style.colorScheme = mode;
}

function subscribeTheme(callback: () => void) {
  if (typeof window === "undefined") {
    return () => {};
  }

  const mediaQuery = window.matchMedia("(prefers-color-scheme: dark)");

  const handleStorage = (event: StorageEvent) => {
    if (event.key === THEME_STORAGE_KEY) {
      const next: TThemeMode =
        event.newValue === "dark" || event.newValue === "light"
          ? event.newValue
          : mediaQuery.matches
            ? "dark"
            : "light";
      applyThemeToDom(next);
      callback();
    }
  };

  const handleMediaChange = (event: MediaQueryListEvent) => {
    try {
      const saved = window.localStorage.getItem(THEME_STORAGE_KEY);
      if (saved === "light" || saved === "dark") {
        return;
      }
    } catch {
      // Ignore storage access errors
    }
    const next: TThemeMode = event.matches ? "dark" : "light";
    applyThemeToDom(next);
    callback();
  };

  const handleCustomEvent = () => callback();

  window.addEventListener("storage", handleStorage);
  window.addEventListener(THEME_EVENT, handleCustomEvent);
  mediaQuery.addEventListener("change", handleMediaChange);

  return () => {
    window.removeEventListener("storage", handleStorage);
    window.removeEventListener(THEME_EVENT, handleCustomEvent);
    mediaQuery.removeEventListener("change", handleMediaChange);
  };
}

const emptySubscribe = () => () => {};

export function AppProviders({ children }: { children: React.ReactNode }) {
  const mounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false,
  );

  const theme = useSyncExternalStore<TThemeMode>(
    subscribeTheme,
    readActiveTheme,
    () => "light",
  );

  useEffect(() => {
    // Sync DOM with stored preference or OS preference on mount
    let resolved: TThemeMode = "light";
    try {
      const saved = window.localStorage.getItem(THEME_STORAGE_KEY);
      if (saved === "light" || saved === "dark") {
        resolved = saved;
      } else {
        resolved = window.matchMedia("(prefers-color-scheme: dark)").matches
          ? "dark"
          : "light";
      }
    } catch {
      resolved = window.matchMedia("(prefers-color-scheme: dark)").matches
        ? "dark"
        : "light";
    }

    if (resolved !== readActiveTheme()) {
      applyThemeToDom(resolved);
      window.dispatchEvent(new Event(THEME_EVENT));
    }
  }, []);

  const setTheme = useCallback((next: TThemeMode) => {
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, next);
    } catch {
      // Ignore storage write errors
    }
    applyThemeToDom(next);
    window.dispatchEvent(new Event(THEME_EVENT));
  }, []);

  const toggleTheme = useCallback(() => {
    const current = readActiveTheme();
    setTheme(current === "dark" ? "light" : "dark");
  }, [setTheme]);

  return (
    <ThemeContext.Provider value={{ theme, mounted, setTheme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  return useContext(ThemeContext);
}
