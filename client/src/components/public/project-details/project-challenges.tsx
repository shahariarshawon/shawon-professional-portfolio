import { SectionHeading } from "@/components/shared/section-heading";
import { cn } from "@/lib/utils";
import { TProjectChallenge } from "@/types/portfolio";

type TProjectChallengesProps = {
  challenges?: TProjectChallenge[];
};

export function ProjectChallenges({ challenges = [] }: TProjectChallengesProps) {
  if (!challenges.length) {
    return null;
  }

  const sorted = challenges.slice().sort((a, b) => a.order - b.order);

  return (
    <section className="section-padding border-t border-site">
      <div className="container-custom">
        <SectionHeading
          index="04"
          eyebrow="Technical Challenges"
          title="Engineering bottlenecks and how they were addressed."
          description="Key architectural decisions made to preserve performance, isolation, and maintainability."
          meta={`${String(sorted.length).padStart(2, "0")} Decisions`}
        />

        <div className="mt-12 divide-y divide-(--color-border) border-y border-site md:mt-14">
          {sorted.map((item, idx) => (
            <article
              key={item.id}
              className={cn(
                "grid gap-8 py-8 md:grid-cols-12 md:gap-12",
                idx === 0 && "pt-8",
              )}
            >
              <div className="md:col-span-6">
                <p className="editorial-kicker tabular-nums text-muted">
                  <span className="text-highlight">
                    {String(idx + 1).padStart(2, "0")} /{" "}
                  </span>
                  Challenge
                </p>

                <p className="mt-3 text-lg font-semibold leading-7 text-highlight">
                  {item.challenge}
                </p>
              </div>

              {item.solution ? (
                <div className="md:col-span-6 md:border-l md:border-site md:pl-10">
                  <p className="editorial-kicker text-muted">
                    How It Was Addressed
                  </p>

                  <p className="mt-3 text-sm leading-7 text-normal sm:text-base">
                    {item.solution}
                  </p>
                </div>
              ) : null}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
