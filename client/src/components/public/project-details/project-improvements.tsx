import { SectionHeading } from "@/components/shared/section-heading";
import { TProjectImprovement } from "@/types/portfolio";

type TProjectImprovementsProps = {
  improvements?: TProjectImprovement[];
};

export function ProjectImprovements({
  improvements = [],
}: TProjectImprovementsProps) {
  if (!improvements.length) {
    return null;
  }

  const sorted = improvements.slice().sort((a, b) => a.order - b.order);

  return (
    <section className="section-padding border-t border-site">
      <div className="container-custom">
        <SectionHeading
          index="05"
          eyebrow="Potential Future Improvements"
          title="Planned directions for future iteration."
          description="Potential enhancements identified for ongoing scalability, observability, and operational efficiency."
          meta="Roadmap Ideas"
        />

        <div className="mt-12 grid grid-cols-1 border-l border-t border-site md:mt-14 md:grid-cols-3">
          {sorted.map((item, idx) => (
            <div
              key={item.id}
              className="border-b border-r border-site p-6 sm:p-8"
            >
              <p className="editorial-kicker tabular-nums text-muted">
                {String(idx + 1).padStart(2, "0")} / Potential Improvement
              </p>

              <p className="mt-4 text-sm leading-7 text-highlight sm:text-[15px]">
                {item.improvement}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
