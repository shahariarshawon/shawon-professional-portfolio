"use client";

import { Menu, Moon, Sun, X } from "lucide-react";
import { usePathname } from "next/navigation";
import { useEffect, useMemo, useState } from "react";

import { useTheme } from "@/components/providers/app-providers";
import { cn } from "@/lib/utils";
import { TNavbarItem } from "@/types/portfolio";

type TNavbarProps = {
  items: TNavbarItem[];
};

const DEFAULT_NAV_ITEMS: TNavbarItem[] = [
  { id: "home", label: "Home", href: "#home", order: 1, isEnabled: true },
  { id: "about", label: "About", href: "#about", order: 2, isEnabled: true },
  {
    id: "experience",
    label: "Experience",
    href: "#experience",
    order: 3,
    isEnabled: true,
  },
  { id: "work", label: "Work", href: "#projects", order: 4, isEnabled: true },
  {
    id: "achievements",
    label: "Achievements",
    href: "#achievements",
    order: 5,
    isEnabled: true,
  },
  { id: "skills", label: "Skills", href: "#skills", order: 6, isEnabled: true },
  { id: "education", label: "Education", href: "#education", order: 7, isEnabled: true },
  {
    id: "certifications",
    label: "Certifications",
    href: "#certifications",
    order: 8,
    isEnabled: true,
  },
  { id: "services", label: "Services", href: "#services", order: 9, isEnabled: true },
  { id: "contact", label: "Contact", href: "#contact", order: 10, isEnabled: true },
];

export function Navbar({ items }: TNavbarProps) {
  const pathname = usePathname();
  const isHomePage = pathname === "/";
  const { theme, mounted, toggleTheme } = useTheme();

  const [isOpen, setIsOpen] = useState(false);
  const [scrollActiveSection, setScrollActiveSection] = useState("home");

  const activeSection = isHomePage ? scrollActiveSection : "projects";

  const resolveHref = (href: string) => {
    if (href.startsWith("#")) {
      return isHomePage ? href : `/${href}`;
    }
    return href;
  };

  const navItems = useMemo(() => {
    const source = items.length ? items : DEFAULT_NAV_ITEMS;
    return source
      .filter((item) => item.isEnabled !== false)
      .slice()
      .sort((a, b) => a.order - b.order);
  }, [items]);

  useEffect(() => {
    if (!isHomePage) {
      return;
    }

    const sectionIds = navItems
      .map((item) => item.href.replace(/^#/, ""))
      .filter(Boolean);

    const handleScroll = () => {
      const sections = sectionIds
        .map((id) => {
          const el = document.getElementById(id);
          return el ? { id, top: el.offsetTop } : null;
        })
        .filter((entry): entry is { id: string; top: number } => entry !== null)
        .sort((a, b) => a.top - b.top);

      if (!sections.length) {
        return;
      }

      const nearBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 24;

      if (nearBottom) {
        setScrollActiveSection(sections[sections.length - 1].id);
        return;
      }

      const triggerY = window.scrollY + 140;
      let current = sections[0].id;

      for (const section of sections) {
        if (triggerY >= section.top) {
          current = section.id;
        }
      }

      setScrollActiveSection(current);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
    };
  }, [isHomePage, navItems]);

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsOpen(false);
      }
    };

    const handleResize = () => {
      if (window.innerWidth >= 1024) {
        setIsOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("resize", handleResize);
    };
  }, [isOpen]);

  const isDark = mounted && theme === "dark";

  return (
    <header className="sticky top-0 z-50 border-b border-site bg-site transition-colors duration-200">
      <div className="container-custom flex h-16 items-center justify-between gap-4">
        <a
          href={resolveHref("#home")}
          onClick={() => setIsOpen(false)}
          className="inline-flex shrink-0 items-baseline gap-2 text-highlight transition-opacity duration-200 hover:opacity-70"
        >
          <span className="text-xs font-bold uppercase tracking-[0.22em]">
            Shawon
          </span>
          <span className="hidden text-[10px] font-medium uppercase tracking-[0.16em] text-muted 2xl:inline">
            / Engineer
          </span>
        </a>

        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-3.5 lg:flex xl:gap-5 2xl:gap-6"
        >
          {navItems.map((item) => {
            const id = item.href.replace(/^#/, "");
            const isActive = activeSection === id;

            return (
              <a
                key={item.id}
                href={resolveHref(item.href)}
                data-active={isActive ? "true" : "false"}
                aria-current={isActive ? "location" : undefined}
                className={cn(
                  "editorial-link whitespace-nowrap py-1 text-[10px] uppercase tracking-[0.12em] xl:text-[11px] xl:tracking-[0.15em]",
                  isActive
                    ? "font-semibold text-highlight"
                    : "font-medium text-normal hover:text-highlight",
                )}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={
              mounted
                ? isDark
                  ? "Switch to light theme"
                  : "Switch to dark theme"
                : "Toggle theme"
            }
            title={
              mounted
                ? isDark
                  ? "Light theme"
                  : "Dark theme"
                : "Toggle theme"
            }
            className="inline-flex h-8 w-8 items-center justify-center border border-site bg-transparent text-highlight transition-colors duration-200 hover:border-(--color-highlight) hover:bg-(--color-highlight) hover:text-(--color-background)"
          >
            {mounted ? (
              isDark ? (
                <Sun size={14} strokeWidth={1.75} aria-hidden="true" />
              ) : (
                <Moon size={14} strokeWidth={1.75} aria-hidden="true" />
              )
            ) : (
              <Moon size={14} strokeWidth={1.75} aria-hidden="true" />
            )}
          </button>

          <button
            type="button"
            aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={isOpen}
            aria-controls="mobile-navigation"
            onClick={() => setIsOpen((prev) => !prev)}
            className="inline-flex h-8 items-center gap-2 border border-site-strong bg-transparent px-3 text-[11px] font-semibold uppercase tracking-[0.16em] text-highlight transition-colors duration-200 hover:border-(--color-highlight) hover:bg-(--color-highlight) hover:text-(--color-background) lg:hidden"
          >
            <span>{isOpen ? "Close" : "Menu"}</span>
            {isOpen ? (
              <X size={14} strokeWidth={1.75} aria-hidden="true" />
            ) : (
              <Menu size={14} strokeWidth={1.75} aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      <div
        id="mobile-navigation"
        hidden={!isOpen}
        className={cn(
          "border-t border-site bg-site transition-all duration-300 lg:hidden",
          isOpen ? "block animate-editorial-fade" : "hidden",
        )}
      >
        <nav
          aria-label="Mobile navigation"
          className="container-custom divide-y divide-(--color-border) py-2"
        >
          {navItems.map((item, index) => {
            const id = item.href.replace(/^#/, "");
            const isActive = activeSection === id;
            const num = String(index + 1).padStart(2, "0");

            return (
              <a
                key={item.id}
                href={resolveHref(item.href)}
                onClick={() => setIsOpen(false)}
                aria-current={isActive ? "location" : undefined}
                className={cn(
                  "flex items-center justify-between py-3 transition-colors duration-200",
                  isActive
                    ? "text-highlight"
                    : "text-normal hover:text-highlight",
                )}
              >
                <span className="flex items-center gap-4">
                  <span className="tabular-nums text-[11px] font-medium tracking-[0.12em] text-muted">
                    {num}
                  </span>
                  <span
                    className={cn(
                      "text-xs uppercase tracking-[0.15em]",
                      isActive ? "font-semibold" : "font-medium",
                    )}
                  >
                    {item.label}
                  </span>
                </span>

                <span
                  className={cn(
                    "text-[10px] uppercase tracking-[0.16em]",
                    isActive ? "font-semibold text-highlight" : "text-muted",
                  )}
                >
                  {isActive ? "Active" : "↗"}
                </span>
              </a>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
