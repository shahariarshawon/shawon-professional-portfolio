import { Reveal } from "@/components/shared/reveal";
import { SectionHeading } from "@/components/shared/section-heading";
import { SkillCategoryIcon, TechIcon } from "@/components/shared/tech-icon";
import { cn } from "@/lib/utils";
import { TSkillCategory } from "@/types/portfolio";

type TSkillsSectionProps = {
  skills: TSkillCategory[];
};

export function SkillsSection({ skills }: TSkillsSectionProps) {
  const visibleCategories = skills
    .filter((category) => category.isEnabled !== false)
    .slice()
    .sort((a, b) => a.order - b.order);

  const totalSkills = visibleCategories.reduce(
    (sum, category) =>
      sum + category.skills.filter((s) => s.isEnabled !== false).length,
    0,
  );

  return (
    <section id="skills" className="section-padding border-t border-site">
      <div className="container-custom">
        <Reveal>
          <SectionHeading
            index="05"
            eyebrow="Technical Skills"
            title="Full-stack capabilities structured by system layer."
            description="Technologies and engineering practices used across frontend interfaces, backend services, data pipelines, AI workflows, and cloud deployment."
            meta={`${String(visibleCategories.length).padStart(2, "0")} Domains · ${totalSkills} Technologies`}
          />
        </Reveal>

        <Reveal delayMs={80}>
          <div className="mt-12 grid grid-cols-1 border-l border-t border-site md:mt-16 md:grid-cols-2">
            {visibleCategories.map((category, idx) => {
              const categoryItems = category.skills
                .filter((skill) => skill.isEnabled !== false)
                .slice()
                .sort((a, b) => a.order - b.order);

              const isOddLast =
                visibleCategories.length % 2 === 1 &&
                idx === visibleCategories.length - 1;

              return (
                <div
                  key={category.id}
                  className={cn(
                    "flex flex-col justify-between border-b border-r border-site p-6 transition-colors duration-300 hover:bg-(--color-card) sm:p-8",
                    isOddLast && "md:col-span-2",
                  )}
                >
                  <div>
                    <div className="flex items-center justify-between gap-4 border-b border-site pb-4">
                      <span className="editorial-kicker tabular-nums text-muted">
                        {String(idx + 1).padStart(2, "0")} / Domain
                      </span>

                      <span className="tabular-nums text-xs font-medium text-muted">
                        {String(categoryItems.length).padStart(2, "0")}
                      </span>
                    </div>

                    <div className="mt-5 flex items-center gap-3">
                      <span className="inline-flex h-8 w-8 items-center justify-center border border-site bg-site text-highlight">
                        <SkillCategoryIcon category={category.name} size={16} />
                      </span>

                      <h3 className="text-xl font-bold tracking-[-0.02em] text-highlight sm:text-2xl">
                        {category.name}
                      </h3>
                    </div>
                  </div>

                  <ul className="mt-6 flex flex-wrap gap-2">
                    {categoryItems.map((skill) => (
                      <li key={skill.id}>
                        <span className="inline-flex items-center gap-2 border border-site bg-site px-3 py-1.5 text-xs font-medium tracking-[0.03em] text-highlight transition-colors duration-200 hover:border-(--color-highlight) hover:bg-(--color-highlight) hover:text-(--color-background)">
                          <TechIcon name={skill.name} size={13} />
                          <span>{skill.name}</span>
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
