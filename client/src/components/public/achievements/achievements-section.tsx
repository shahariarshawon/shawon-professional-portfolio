import { ArrowUpRight, Award, Globe } from "lucide-react";
import { SiCodechef, SiCodeforces, SiLeetcode } from "react-icons/si";

import { Reveal } from "@/components/shared/reveal";
import { SectionHeading } from "@/components/shared/section-heading";
import { TAchievementItem } from "@/types/portfolio";

type TAchievementsSectionProps = {
  achievements: TAchievementItem[];
};

function getPlatformIcon(name: string) {
  const lower = name.toLowerCase();

  if (lower.includes("codeforces")) {
    return <SiCodeforces size={15} aria-hidden="true" />;
  }

  if (lower.includes("codechef")) {
    return <SiCodechef size={15} aria-hidden="true" />;
  }

  if (lower.includes("leetcode")) {
    return <SiLeetcode size={15} aria-hidden="true" />;
  }

  return <ArrowUpRight size={15} aria-hidden="true" />;
}

export function AchievementsSection({
  achievements,
}: TAchievementsSectionProps) {
  const visibleItems = achievements
    .filter((item) => item.isEnabled !== false)
    .slice()
    .sort((a, b) => a.order - b.order);

  if (!visibleItems.length) {
    return null;
  }

  return (
    <section id="achievements" className="section-padding border-t border-site">
      <div className="container-custom">
        <Reveal>
          <SectionHeading
            index="04"
            eyebrow="Achievements"
            title="Competitions, entrepreneurship, and problem solving."
            description="Selected milestones across collegiate programming contests, independent product building, and continuous algorithmic practice."
            meta={`${String(visibleItems.length).padStart(2, "0")} Highlights`}
          />
        </Reveal>

        <div className="mt-12 grid grid-cols-1 border-l border-t border-site md:mt-16 lg:grid-cols-3">
          {visibleItems.map((item, idx) => {
            const indexLabel = String(idx + 1).padStart(2, "0");

            return (
              <Reveal
                key={item.id}
                delayMs={idx * 80}
                className="flex flex-col justify-between border-b border-r border-site p-6 transition-colors duration-300 hover:bg-(--color-card) sm:p-8"
              >
                <div>
                  <div className="flex items-center justify-between gap-4 border-b border-site pb-4">
                    <p className="editorial-kicker tabular-nums text-muted">
                      <span className="text-highlight">{indexLabel} / </span>
                      {item.category}
                    </p>

                    {item.category.toLowerCase().includes("competition") ? (
                      <Award
                        size={16}
                        strokeWidth={1.6}
                        className="text-muted"
                        aria-hidden="true"
                      />
                    ) : item.organizationUrl ? (
                      <Globe
                        size={16}
                        strokeWidth={1.6}
                        className="text-muted"
                        aria-hidden="true"
                      />
                    ) : null}
                  </div>

                  <h3 className="mt-6 text-2xl font-bold leading-[1.2] tracking-[-0.025em] text-highlight">
                    {item.organization && item.organizationUrl ? (
                      <>
                        Founder —{" "}
                        <a
                          href={item.organizationUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="editorial-link inline-flex items-baseline gap-1.5 underline-offset-4"
                        >
                          <span>{item.organization}</span>
                          <ArrowUpRight
                            size={16}
                            strokeWidth={1.75}
                            aria-hidden="true"
                          />
                        </a>
                      </>
                    ) : (
                      item.title
                    )}
                  </h3>

                  <p className="mt-4 text-sm leading-7 text-normal sm:text-[15px]">
                    {item.description}
                  </p>
                </div>

                {item.organization && item.organizationUrl ? (
                  <div className="mt-8 border-t border-site pt-5">
                    <a
                      href={item.organizationUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="editorial-link gap-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-highlight"
                    >
                      <span>Visit Valorian Studio</span>
                      <ArrowUpRight
                        size={13}
                        strokeWidth={1.75}
                        aria-hidden="true"
                      />
                    </a>
                  </div>
                ) : null}

                {item.profiles?.length ? (
                  <div className="mt-8 border-t border-site pt-5">
                    <p className="editorial-kicker text-muted">
                      Coding Platforms
                    </p>

                    <ul className="mt-4 divide-y divide-(--color-border) border-y border-site">
                      {item.profiles.map((profile) => (
                        <li key={profile.id}>
                          <a
                            href={profile.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`${profile.name} profile (opens in new tab)`}
                            className="group flex items-center justify-between py-3 text-xs font-medium uppercase tracking-[0.14em] text-normal transition-colors hover:text-highlight"
                          >
                            <span className="inline-flex items-center gap-2.5">
                              {getPlatformIcon(profile.name)}
                              <span>{profile.name}</span>
                            </span>

                            <ArrowUpRight
                              size={13}
                              strokeWidth={1.6}
                              className="text-muted transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-highlight"
                              aria-hidden="true"
                            />
                          </a>
                        </li>
                      ))}
                    </ul>
                  </div>
                ) : null}
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
