import { BriefcaseBusiness } from "lucide-react";
import Image from "next/image";

import { Reveal } from "@/components/shared/reveal";
import { SectionHeading } from "@/components/shared/section-heading";
import { cn } from "@/lib/utils";
import { TExperience } from "@/types/portfolio";

type TExperienceSectionProps = {
  experiences: TExperience[];
};

export function ExperienceSection({ experiences }: TExperienceSectionProps) {
  const visibleExperiences = experiences
    .filter((item) => item.isEnabled !== false)
    .slice()
    .sort((a, b) => a.order - b.order);

  return (
    <section id="experience" className="section-padding border-t border-site">
      <div className="container-custom">
        <Reveal>
          <SectionHeading
            index="02"
            eyebrow="Experience"
            title="Production delivery, instruction, and applied machine learning."
            description="Hands-on engineering roles across recruitment platform development, technical mentorship, and ML integration."
            meta={`${String(visibleExperiences.length).padStart(2, "0")} Roles`}
          />
        </Reveal>

        <div className="mt-12 divide-y divide-(--color-border) md:mt-16">
          {visibleExperiences.length ? (
            visibleExperiences.map((experience, idx) => {
              const indexLabel = String(idx + 1).padStart(2, "0");
              const bullets = experience.bullets
                .slice()
                .sort((a, b) => a.order - b.order);
              const isRemoteLogo = Boolean(
                experience.companyLogo?.startsWith("http"),
              );

              return (
                <Reveal key={experience.id} delayMs={idx * 80}>
                  <article
                    className={cn(
                      "grid gap-8 py-10 md:py-12 lg:grid-cols-12 lg:gap-12",
                      idx === 0 && "pt-0",
                      idx === visibleExperiences.length - 1 && "pb-0",
                    )}
                  >
                    {/* Left Metadata Column */}
                    <div className="lg:col-span-4">
                      <div className="flex items-center justify-between gap-4 border-b border-site pb-3 text-[11px] font-medium uppercase tracking-[0.16em] text-muted">
                        <span className="tabular-nums text-highlight">
                          {indexLabel} /{" "}
                          {experience.status === "CURRENTLY_WORKING"
                            ? "Active"
                            : "Completed"}
                        </span>
                        <span>{experience.location || "Remote"}</span>
                      </div>

                      <p className="mt-4 tabular-nums text-sm font-medium text-highlight">
                        {experience.startDate} – {experience.endDate || "Present"}
                      </p>

                      <div className="mt-5 flex items-center gap-3.5">
                        <div className="relative flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden border border-site bg-surface text-highlight">
                          {experience.companyLogo ? (
                            <Image
                              src={experience.companyLogo}
                              alt={`${experience.companyName} logo`}
                              width={44}
                              height={44}
                              unoptimized={isRemoteLogo}
                              className="h-full w-full object-cover"
                            />
                          ) : (
                            <BriefcaseBusiness
                              size={18}
                              strokeWidth={1.6}
                              aria-hidden="true"
                            />
                          )}
                        </div>

                        <div>
                          <p className="text-base font-semibold text-highlight">
                            {experience.companyName}
                          </p>
                        </div>
                      </div>
                    </div>

                    {/* Right Role & Responsibilities Column */}
                    <div className="lg:col-span-8">
                      <h3 className="text-2xl font-bold leading-[1.2] tracking-[-0.02em] text-highlight sm:text-[1.75rem]">
                        {experience.role}
                      </h3>

                      {experience.description ? (
                        <p className="mt-4 max-w-2xl text-sm leading-7 text-normal sm:text-base">
                          {experience.description}
                        </p>
                      ) : null}

                      {bullets.length ? (
                        <ul className="mt-6 space-y-3 border-t border-site pt-6">
                          {bullets.map((bullet) => (
                            <li
                              key={bullet.id}
                              className="flex items-start gap-3.5 text-sm leading-7 text-normal sm:text-[15px]"
                            >
                              <span
                                className="mt-3 h-px w-3 shrink-0 bg-(--color-highlight)"
                                aria-hidden="true"
                              />
                              <span>{bullet.text}</span>
                            </li>
                          ))}
                        </ul>
                      ) : null}

                      {experience.metrics.length ? (
                        <div className="mt-8 grid gap-4 border-t border-site pt-6 sm:grid-cols-3">
                          {experience.metrics.map((metric) => (
                            <div key={metric.id}>
                              <p className="editorial-kicker text-muted">
                                {metric.label}
                              </p>
                              <p className="mt-1.5 text-lg font-bold text-highlight">
                                {metric.value}
                              </p>
                            </div>
                          ))}
                        </div>
                      ) : null}
                    </div>
                  </article>
                </Reveal>
              );
            })
          ) : (
            <div className="border border-site bg-surface p-8 text-center">
              <p className="text-highlight">No experience entries available.</p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
