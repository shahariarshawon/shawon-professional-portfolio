import { ArrowDownRight, ArrowUpRight, Download } from "lucide-react";
import Image from "next/image";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { SiCodechef, SiCodeforces, SiLeetcode } from "react-icons/si";

import { THeroSection, TSocialLink } from "@/types/portfolio";

type THeroSectionProps = {
  hero: THeroSection | null;
};

const DEFAULT_SOCIAL_LINKS: TSocialLink[] = [
  {
    id: "github",
    platform: "GitHub",
    url: "https://github.com/shahariarshawon",
    order: 1,
    isEnabled: true,
  },
  {
    id: "linkedin",
    platform: "LinkedIn",
    url: "https://www.linkedin.com/in/alshahariar-dev",
    order: 2,
    isEnabled: true,
  },
  {
    id: "codeforces",
    platform: "Codeforces",
    url: "https://codeforces.com/profile/Noobman15025",
    order: 3,
    isEnabled: true,
  },
  {
    id: "codechef",
    platform: "CodeChef",
    url: "https://www.codechef.com/users/noobman15025",
    order: 4,
    isEnabled: true,
  },
  {
    id: "leetcode",
    platform: "LeetCode",
    url: "https://leetcode.com/u/sqB8urdHxJ/",
    order: 5,
    isEnabled: true,
  },
];

function getSocialIcon(platform: string) {
  const normalized = platform.toLowerCase();

  if (normalized.includes("github")) {
    return <FaGithub size={14} aria-hidden="true" />;
  }

  if (normalized.includes("linkedin")) {
    return <FaLinkedin size={14} aria-hidden="true" />;
  }

  if (normalized.includes("codeforces")) {
    return <SiCodeforces size={14} aria-hidden="true" />;
  }

  if (normalized.includes("codechef")) {
    return <SiCodechef size={14} aria-hidden="true" />;
  }

  if (normalized.includes("leetcode")) {
    return <SiLeetcode size={14} aria-hidden="true" />;
  }

  return <ArrowUpRight size={14} aria-hidden="true" />;
}

export function HeroSection({ hero }: THeroSectionProps) {
  const name = hero?.name || "Al Shahariar Arafat Shawon";
  const designation = hero?.designation || "Full-Stack Software Engineer";
  const introduction =
    hero?.introduction ||
    "I build AI-enabled SaaS platforms, recruitment systems, and scalable web applications, combining thoughtful frontend experiences with robust backend architecture.";
  const photoUrl = hero?.photoUrl || "/images/profile/professional-photo.png";
  const resumeUrl = hero?.resumeUrl || "/resume.pdf";

  const showContact = hero?.isGetInTouchEnabled ?? true;
  const showDownloadResume = hero?.isDownloadResumeEnabled ?? true;
  const showViewResume = hero?.isViewResumeEnabled ?? true;

  const socialLinks = (
    hero?.socialLinks?.length ? hero.socialLinks : DEFAULT_SOCIAL_LINKS
  )
    .filter((link) => link.isEnabled !== false)
    .slice()
    .sort((a, b) => a.order - b.order);

  const techHighlights = (hero?.techHighlights || [])
    .filter((tech) => tech.isEnabled !== false)
    .slice()
    .sort((a, b) => a.order - b.order);

  return (
    <section
      id="home"
      className="bg-site pb-16 pt-8 md:pb-24 md:pt-12 lg:pb-28 lg:pt-14"
    >
      <div className="container-custom">
        {/* Top Editorial Metadata Strip */}
        <div className="animate-editorial-fade flex flex-wrap items-center justify-between gap-x-6 gap-y-2 border-b border-site pb-4 text-[11px] font-medium uppercase tracking-[0.16em] text-muted">
          <span className="tabular-nums text-highlight">00 / Portfolio</span>

          <div className="flex flex-wrap items-center gap-x-6 gap-y-1.5">
            <span>Dhaka, Bangladesh</span>
            <span className="inline-flex items-center gap-2 text-highlight">
              <span
                className="inline-block h-1.5 w-1.5 bg-(--color-highlight)"
                aria-hidden="true"
              />
              Open to Remote Opportunities
            </span>
          </div>
        </div>

        {/* Oversized Editorial Masthead */}
        <div className="animate-editorial-up delay-1 pt-7 md:pt-10">
          <h1 className="display-hero max-w-[16ch] uppercase">{name}</h1>
        </div>

        {/* Asymmetric Editorial Composition */}
        <div className="mt-8 grid gap-12 border-t border-site pt-8 md:mt-10 md:pt-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Role, Intro, CTAs, Links */}
          <div className="animate-editorial-up delay-2 flex flex-col justify-between lg:col-span-7">
            <div>
              <p className="editorial-kicker text-muted">Role &amp; Focus</p>

              <p className="mt-3 text-2xl font-semibold leading-[1.18] tracking-[-0.025em] text-highlight sm:text-3xl md:text-[2rem]">
                {designation}
              </p>

              <p className="mt-6 max-w-xl text-base leading-[1.75] text-normal md:text-[17px]">
                {introduction}
              </p>

              {/* Minimal Rectangular Actions */}
              <div className="mt-8 flex flex-wrap items-center gap-3.5 sm:gap-4">
                {showDownloadResume ? (
                  <a
                    href={resumeUrl}
                    download="Al_Shahariar_Arafat_Shawon_Resume.pdf"
                    className="btn-editorial"
                  >
                    <span>Download Resume</span>
                    <Download size={14} strokeWidth={1.75} aria-hidden="true" />
                  </a>
                ) : null}

                {showContact ? (
                  <a href="#contact" className="btn-editorial-outline">
                    <span>Contact</span>
                    <ArrowDownRight
                      size={15}
                      strokeWidth={1.75}
                      aria-hidden="true"
                    />
                  </a>
                ) : null}

                {showViewResume ? (
                  <a
                    href={resumeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="editorial-link ml-1 py-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-highlight"
                  >
                    <span>View Resume</span>
                    <ArrowUpRight
                      size={13}
                      strokeWidth={1.75}
                      className="ml-1"
                      aria-hidden="true"
                    />
                  </a>
                ) : null}
              </div>
            </div>

            {/* Social Profiles & Core Stack */}
            <div className="mt-12 border-t border-site pt-6 lg:mt-16">
              <div className="flex flex-col gap-6 sm:flex-row sm:items-start sm:justify-between">
                <div>
                  <p className="editorial-kicker text-muted">Profiles</p>

                  <ul className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-3">
                    {socialLinks.map((link) => (
                      <li key={link.id}>
                        <a
                          href={link.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`${link.platform} profile (opens in new tab)`}
                          className="editorial-link gap-2 py-0.5 text-xs font-medium uppercase tracking-[0.14em] text-normal hover:text-highlight"
                        >
                          {getSocialIcon(link.platform)}
                          <span>{link.platform}</span>
                          <ArrowUpRight
                            size={12}
                            strokeWidth={1.6}
                            className="opacity-65"
                            aria-hidden="true"
                          />
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>

                {techHighlights.length ? (
                  <div className="sm:max-w-[260px] sm:text-right">
                    <p className="editorial-kicker text-muted">Core Stack</p>
                    <p className="mt-3 text-xs font-medium leading-6 tracking-[0.04em] text-highlight">
                      {techHighlights.map((tech) => tech.name).join(" / ")}
                    </p>
                  </div>
                ) : null}
              </div>
            </div>
          </div>

          {/* Right Column: Editorial Portrait Photography */}
          <div className="animate-editorial-up delay-3 lg:col-span-5">
            <figure className="group mx-auto w-full max-w-[420px] lg:ml-auto lg:mr-0 lg:max-w-[440px]">
              <div className="relative aspect-4/5 w-full overflow-hidden border border-site bg-surface">
                {photoUrl ? (
                  <Image
                    src={photoUrl}
                    alt={name}
                    fill
                    preload
                    sizes="(max-width: 640px) calc(100vw - 32px), (max-width: 1024px) 420px, 440px"
                    className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.015]"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center p-8">
                    <span className="text-4xl font-bold tracking-[-0.04em] text-highlight">
                      AS
                    </span>
                  </div>
                )}
              </div>

              <figcaption className="mt-3 flex items-center justify-between gap-4 border-t border-site pt-3 text-[11px] font-medium uppercase tracking-[0.14em] text-muted">
                <span>Al Shahariar Arafat Shawon</span>
                <span className="tabular-nums text-highlight">Dhaka — BD</span>
              </figcaption>
            </figure>
          </div>
        </div>
      </div>
    </section>
  );
}
