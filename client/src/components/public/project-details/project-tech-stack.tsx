import { SectionHeading } from "@/components/shared/section-heading";
import { TProject } from "@/types/portfolio";
import { ProjectBadge } from "./project-badge";

type TProjectTechStackProps = {
  project: TProject;
};

export function ProjectTechStack({ project }: TProjectTechStackProps) {
  if (!project.techStack.length) {
    return null;
  }

  return (
    <section className="section-padding border-t border-site">
      <div className="container-custom">
        <SectionHeading
          index="02"
          eyebrow="Technology Stack"
          title="Core technologies powering the system."
          description="Languages, frameworks, datastores, and infrastructure components used in implementation."
          meta={`${String(project.techStack.length).padStart(2, "0")} Technologies`}
        />

        <div className="mt-12 flex flex-wrap gap-2.5 md:mt-14">
          {project.techStack.map((tech) => (
            <ProjectBadge key={tech}>{tech}</ProjectBadge>
          ))}
        </div>
      </div>
    </section>
  );
}
