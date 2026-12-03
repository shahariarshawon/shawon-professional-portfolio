import { ArrowUp, ArrowUpRight } from "lucide-react";

import { TFooter } from "@/types/portfolio";

type TFooterProps = {
  footer: TFooter;
  basePath?: string;
};

export function Footer({ footer, basePath = "" }: TFooterProps) {
  const resolveHref = (href: string) => {
    if (href.startsWith("#")) {
      return `${basePath}${href}`;
    }
    return href;
  };

  const quickLinks = (footer?.quickLinks || [])
    .filter((link) => link.isEnabled !== false)
    .slice()
    .sort((a, b) => a.order - b.order);

  const socialLinks = (footer?.socialLinks || [])
    .filter((link) => link.isEnabled !== false)
    .slice()
    .sort((a, b) => a.order - b.order);

  return (
    <footer className="border-t border-site bg-site py-12 md:py-16">
      <div className="container-custom">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5">
            <h2 className="text-xl font-bold tracking-[-0.02em] text-highlight sm:text-2xl">
              {footer?.name || "Al Shahariar Arafat Shawon"}
            </h2>

            <p className="mt-2 editorial-kicker text-muted">
              Full-Stack Software Engineer
            </p>

            <p className="mt-4 max-w-md text-sm leading-7 text-normal">
              {footer?.tagline ||
                "Full-Stack Software Engineer building useful, scalable digital products."}
            </p>
          </div>

          <div className="grid gap-8 sm:grid-cols-2 lg:col-span-7">
            <div>
              <p className="editorial-kicker text-muted">Navigation</p>
              <nav aria-label="Footer navigation" className="mt-4">
                <ul className="grid grid-cols-2 gap-x-6 gap-y-2.5">
                  {quickLinks.map((link) => (
                    <li key={link.id}>
                      <a
                        href={resolveHref(link.href)}
                        className="editorial-link text-xs font-medium uppercase tracking-[0.14em] text-normal hover:text-highlight"
                      >
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>
            </div>

            <div>
              <p className="editorial-kicker text-muted">Profiles</p>
              <ul className="mt-4 space-y-2.5">
                {socialLinks.map((link) => (
                  <li key={link.id}>
                    <a
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${link.platform} profile (opens in new tab)`}
                      className="editorial-link gap-1.5 text-xs font-medium uppercase tracking-[0.14em] text-normal hover:text-highlight"
                    >
                      <span>{link.platform}</span>
                      <ArrowUpRight
                        size={12}
                        className="opacity-65"
                        aria-hidden="true"
                      />
                    </a>
                  </li>
                ))}
                <li>
                  <a
                    href="https://valorianstudio.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Valorian Studio website (opens in new tab)"
                    className="editorial-link gap-1.5 text-xs font-medium uppercase tracking-[0.14em] text-normal hover:text-highlight"
                  >
                    <span>Valorian Studio</span>
                    <ArrowUpRight
                      size={12}
                      className="opacity-65"
                      aria-hidden="true"
                    />
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-4 border-t border-site pt-6 text-xs text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>
            {footer?.copyright ||
              "© 2026 Al Shahariar Arafat Shawon. All rights reserved."}
          </p>

          <a
            href="#top"
            className="editorial-link w-fit gap-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-highlight"
          >
            <span>Back to Top</span>
            <ArrowUp size={13} strokeWidth={1.75} aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}
