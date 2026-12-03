import { ArrowRight, ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { FaGithub } from "react-icons/fa";

import { Reveal } from "@/components/shared/reveal";
import { SectionHeading } from "@/components/shared/section-heading";
import { TechIcon } from "@/components/shared/tech-icon";
import { cn } from "@/lib/utils";
import { TProject } from "@/types/portfolio";

type TProjectsSectionProps = {
  projects: TProject[];
};

export function ProjectsSection({ projects }: TProjectsSectionProps) {
  const visibleProjects = projects
    .filter((project) => project.isEnabled !== false)
    .slice()
    .sort((a, b) => a.order - b.order);

  return (
    <section id="projects" className="section-padding border-t border-site">
      <div className="container-custom">
        <Reveal>
          <SectionHeading
            index="03"
            eyebrow="Selected Work"
            title="Engineering products built for real production workflows."
            description="Three full-stack and backend systems spanning multi-tenant AI governance, recruitment automation, and multi-vendor marketplace architecture."
            meta={`${String(visibleProjects.length).padStart(2, "0")} Projects`}
          />
        </Reveal>

        <div className="mt-12 divide-y divide-(--color-border) md:mt-16">
          {visibleProjects.map((project, idx) => {
            const projectNumber = String(idx + 1).padStart(2, "0");
            const image = project.images?.[0];
            const imageUrl = image?.url || "";
            const isRemoteImage = imageUrl.startsWith("http");

            const isReversed = idx === 1;
            const isWideSpread = idx === 2;

            return (
              <article
                key={project.id}
                className={cn(
                  "py-12 md:py-16",
                  idx === 0 && "pt-0",
                  idx === visibleProjects.length - 1 && "pb-0",
                )}
              >
                {isWideSpread ? (
                  <div className="space-y-8">
                    <Link
                      href={`/projects/${project.slug}`}
                      aria-label={`View details for ${project.name}`}
                      className="group relative block overflow-hidden border border-site bg-surface"
                    >
                      <div className="relative aspect-video w-full overflow-hidden sm:aspect-19/7">
                        {imageUrl ? (
                          <Image
                            src={imageUrl}
                            alt={image?.altText || project.name}
                            fill
                            unoptimized={isRemoteImage}
                            sizes="(max-width: 640px) calc(100vw - 32px), (max-width: 1024px) calc(100vw - 64px), 1320px"
                            className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.015]"
                          />
                        ) : (
                          <div className="flex h-full w-full items-center justify-center p-8">
                            <span className="editorial-kicker text-muted">
                              {project.name}
                            </span>
                          </div>
                        )}
                      </div>
                    </Link>

                    <div className="grid gap-8 lg:grid-cols-12 lg:items-start lg:gap-12">
                      <div className="lg:col-span-6">
                        <div className="flex items-center gap-3 text-[11px] font-medium uppercase tracking-[0.16em] text-muted">
                          <span className="tabular-nums text-highlight">
                            {projectNumber}
                          </span>
                          <span>/</span>
                          <span>Featured Case Study</span>
                        </div>

                        <h3 className="mt-4 text-2xl font-bold leading-[1.15] tracking-[-0.025em] text-highlight sm:text-3xl">
                          <Link
                            href={`/projects/${project.slug}`}
                            className="transition-opacity duration-200 hover:opacity-75"
                          >
                            {project.name}
                          </Link>
                        </h3>

                        <p className="mt-4 max-w-xl text-sm leading-7 text-normal sm:text-base">
                          {project.shortDescription}
                        </p>
                      </div>

                      <div className="lg:col-span-6 lg:border-l lg:border-site lg:pl-10">
                        <p className="editorial-kicker text-muted">
                          Architecture &amp; Stack
                        </p>

                        <div className="mt-3 flex flex-wrap gap-2">
                          {project.techStack.slice(0, 10).map((tech) => (
                            <span
                              key={tech}
                              className="inline-flex items-center gap-1.5 border border-site px-2.5 py-1 text-[11px] font-medium tracking-[0.04em] text-highlight"
                            >
                              <TechIcon name={tech} size={12} />
                              <span>{tech}</span>
                            </span>
                          ))}
                        </div>

                        <div className="mt-7 flex flex-wrap items-center gap-4">
                          <Link
                            href={`/projects/${project.slug}`}
                            className="btn-editorial"
                          >
                            <span>View Project</span>
                            <ArrowRight
                              size={14}
                              strokeWidth={1.75}
                              aria-hidden="true"
                            />
                          </Link>

                          {project.liveLink ? (
                            <a
                              href={project.liveLink}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="btn-editorial-outline"
                            >
                              <span>Live Site</span>
                              <ArrowUpRight
                                size={14}
                                strokeWidth={1.75}
                                aria-hidden="true"
                              />
                            </a>
                          ) : null}

                          {project.githubLink ? (
                            <a
                              href={project.githubLink}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="editorial-link py-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-highlight"
                            >
                              <FaGithub
                                size={14}
                                className="mr-1.5"
                                aria-hidden="true"
                              />
                              <span>GitHub</span>
                              <ArrowUpRight
                                size={12}
                                className="ml-1"
                                aria-hidden="true"
                              />
                            </a>
                          ) : null}
                        </div>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="grid gap-8 lg:grid-cols-12 lg:items-center lg:gap-12">
                    <div
                      className={cn(
                        isReversed
                          ? "lg:order-2 lg:col-span-7"
                          : "lg:col-span-8",
                      )}
                    >
                      <Link
                        href={`/projects/${project.slug}`}
                        aria-label={`View details for ${project.name}`}
                        className="group relative block overflow-hidden border border-site bg-surface"
                      >
                        <div className="relative aspect-2/1 w-full overflow-hidden">
                          {imageUrl ? (
                            <Image
                              src={imageUrl}
                              alt={image?.altText || project.name}
                              fill
                              unoptimized={isRemoteImage}
                              sizes={
                                isReversed
                                  ? "(max-width: 1024px) 100vw, 58vw"
                                  : "(max-width: 1024px) 100vw, 66vw"
                              }
                              className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.015]"
                            />
                          ) : (
                            <div className="flex h-full w-full items-center justify-center p-8">
                              <span className="editorial-kicker text-muted">
                                {project.name}
                              </span>
                            </div>
                          )}
                        </div>
                      </Link>
                    </div>

                    <div
                      className={cn(
                        "flex flex-col justify-between",
                        isReversed
                          ? "lg:order-1 lg:col-span-5"
                          : "lg:col-span-4",
                      )}
                    >
                      <div>
                        <div className="flex items-center gap-3 text-[11px] font-medium uppercase tracking-[0.16em] text-muted">
                          <span className="tabular-nums text-highlight">
                            {projectNumber}
                          </span>
                          <span>/</span>
                          <span>
                            {project.isFeatured
                              ? "Featured Project"
                              : "Case Study"}
                          </span>
                        </div>

                        <h3 className="mt-4 text-2xl font-bold leading-[1.15] tracking-[-0.025em] text-highlight sm:text-3xl">
                          <Link
                            href={`/projects/${project.slug}`}
                            className="transition-opacity duration-200 hover:opacity-75"
                          >
                            {project.name}
                          </Link>
                        </h3>

                        <p className="mt-4 text-sm leading-7 text-normal sm:text-base">
                          {project.shortDescription}
                        </p>

                        <div className="mt-6 border-t border-site pt-5">
                          <p className="editorial-kicker text-muted">
                            Tech Stack
                          </p>
                          <div className="mt-3 flex flex-wrap gap-1.5">
                            {project.techStack.slice(0, 10).map((tech) => (
                              <span
                                key={tech}
                                className="inline-flex items-center gap-1.5 border border-site px-2.5 py-1 text-[11px] font-medium tracking-[0.04em] text-highlight"
                              >
                                <TechIcon name={tech} size={12} />
                                <span>{tech}</span>
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>

                      <div className="mt-8 flex flex-wrap items-center gap-3.5">
                        <Link
                          href={`/projects/${project.slug}`}
                          className="btn-editorial"
                        >
                          <span>View Project</span>
                          <ArrowRight
                            size={14}
                            strokeWidth={1.75}
                            aria-hidden="true"
                          />
                        </Link>

                        {project.liveLink ? (
                          <a
                            href={project.liveLink}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn-editorial-outline"
                          >
                            <span>Live Site</span>
                            <ArrowUpRight
                              size={14}
                              strokeWidth={1.75}
                              aria-hidden="true"
                            />
                          </a>
                        ) : null}

                        {project.githubLink ? (
                          <a
                            href={project.githubLink}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="editorial-link ml-1 py-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-highlight"
                          >
                            <FaGithub
                              size={14}
                              className="mr-1.5"
                              aria-hidden="true"
                            />
                            <span>GitHub</span>
                            <ArrowUpRight
                              size={12}
                              className="ml-1"
                              aria-hidden="true"
                            />
                          </a>
                        ) : null}
                      </div>
                    </div>
                  </div>
                )}
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
