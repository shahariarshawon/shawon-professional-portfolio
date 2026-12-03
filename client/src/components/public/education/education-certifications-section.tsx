import { Reveal } from "@/components/shared/reveal";
import { SectionHeading } from "@/components/shared/section-heading";
import { cn } from "@/lib/utils";
import { TCertification, TEducation } from "@/types/portfolio";

type TEducationCertificationsSectionProps = {
  education: TEducation[];
  certifications?: TCertification[];
};

export function EducationCertificationsSection({
  education,
}: TEducationCertificationsSectionProps) {
  const visibleEducation = education
    .filter((item) => item.isEnabled !== false)
    .slice()
    .sort((a, b) => a.order - b.order);

  return (
    <section id="education" className="section-padding border-t border-site">
      <div className="container-custom">
        <Reveal>
          <SectionHeading
            index="06"
            eyebrow="Education"
            title="Academic foundation in Computer Science."
            description="Formal undergraduate training in software engineering, algorithms, and computer systems."
            meta={visibleEducation[0]?.duration || "2023 - 2027"}
          />
        </Reveal>

        <div className="mt-12 divide-y divide-(--color-border) md:mt-14">
          {visibleEducation.map((item, idx) => (
            <Reveal key={item.id} delayMs={idx * 80}>
              <article
                className={cn(
                  "grid gap-6 py-8 lg:grid-cols-12 lg:gap-12",
                  idx === 0 && "pt-0",
                  idx === visibleEducation.length - 1 && "pb-0",
                )}
              >
                <div className="lg:col-span-4">
                  <p className="editorial-kicker tabular-nums text-muted">
                    {String(idx + 1).padStart(2, "0")} / Degree
                  </p>
                  <p className="mt-3 tabular-nums text-base font-semibold text-highlight">
                    {item.duration}
                  </p>
                  {item.location ? (
                    <p className="mt-1 text-sm text-normal">{item.location}</p>
                  ) : null}
                </div>

                <div className="lg:col-span-8">
                  <h3 className="text-2xl font-bold leading-[1.2] tracking-[-0.02em] text-highlight sm:text-3xl">
                    {item.degree}
                  </h3>

                  <p className="mt-3 text-base font-medium text-normal sm:text-lg">
                    {item.institution}
                  </p>

                  {item.description ? (
                    <p className="mt-4 max-w-2xl text-sm leading-7 text-normal sm:text-base">
                      {item.description}
                    </p>
                  ) : null}
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
