import { SectionHeading } from "@/components/shared/section-heading";
import { TProject } from "@/types/portfolio";

type TProjectOverviewProps = {
  project: TProject;
};

export function ProjectOverview({ project }: TProjectOverviewProps) {
  const descriptionParagraphs = (project.fullDescription || "")
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean);

  const structuredItems = [
    {
      title: "Problem Statement & Purpose",
      value: project.purpose,
    },
    {
      title: "Target Users",
      value: project.targetUsers,
    },
    {
      title: "Unique Capabilities",
      value: project.uniqueCapabilities,
    },
    {
      title: "Authentication Details",
      value: project.authenticationDetails,
    },
  ].filter((item) => Boolean(item.value));

  if (!structuredItems.length && !descriptionParagraphs.length) {
    return null;
  }

  return (
    <section className="section-padding border-t border-site">
      <div className="container-custom">
        <SectionHeading
          index="01"
          eyebrow="Project Overview"
          title="Problem context and architectural solution."
          meta="System Summary"
        />

        <div className="mt-12 grid gap-12 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-7">
            <p className="editorial-kicker text-muted">
              Solution &amp; System Architecture
            </p>

            <div className="mt-5 space-y-5 text-base leading-[1.8] text-normal sm:text-[17px]">
              {descriptionParagraphs.map((paragraph, index) => (
                <p
                  key={index}
                  className={
                    index === 0 ? "font-medium text-highlight" : undefined
                  }
                >
                  {paragraph}
                </p>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5">
            <dl className="divide-y divide-(--color-border) border-y border-site">
              {structuredItems.map((item) => (
                <div key={item.title} className="py-5">
                  <dt className="editorial-kicker text-muted">{item.title}</dt>
                  <dd className="mt-2.5 text-sm leading-7 text-highlight sm:text-[15px]">
                    {item.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
