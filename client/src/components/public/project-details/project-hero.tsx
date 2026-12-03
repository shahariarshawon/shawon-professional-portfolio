import { ArrowLeft, ArrowUpRight, LockKeyhole } from "lucide-react";
import Link from "next/link";
import { FaGithub } from "react-icons/fa";

import { TProject } from "@/types/portfolio";

type TProjectHeroProps = {
  project: TProject;
};

export function ProjectHero({ project }: TProjectHeroProps) {
  const indexLabel = String(project.order || 1).padStart(2, "0");

  return (
    <section className="bg-site pb-12 pt-8 md:pb-16 md:pt-12">
      <div className="container-custom">
        <div className="animate-editorial-fade flex flex-wrap items-center justify-between gap-4 border-b border-site pb-4">
          <Link
            href="/#projects"
            className="editorial-link gap-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-highlight"
          >
            <ArrowLeft size={14} strokeWidth={1.75} aria-hidden="true" />
            <span>Back to Selected Work</span>
          </Link>

          <span className="editorial-kicker tabular-nums text-muted">
            <span className="text-highlight">{indexLabel} /</span>{" "}
            {project.isFeatured ? "Featured Case Study" : "Case Study"}
          </span>
        </div>

        <div className="animate-editorial-up delay-1 pt-8 md:pt-12">
          <h1 className="max-w-5xl text-3xl font-bold leading-[1.02] tracking-[-0.04em] text-highlight sm:text-5xl lg:text-[4rem]">
            {project.name}
          </h1>

          <div className="mt-8 grid gap-8 border-t border-site pt-8 lg:grid-cols-12 lg:items-end lg:gap-12">
            <p className="text-base leading-[1.75] text-normal sm:text-lg lg:col-span-7">
              {project.shortDescription}
            </p>

            <div className="flex flex-wrap items-center gap-3.5 lg:col-span-5 lg:justify-end">
              {project.liveLink ? (
                <a
                  href={project.liveLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-editorial"
                >
                  <span>Live Preview</span>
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
                  className="btn-editorial-outline"
                >
                  <FaGithub size={14} aria-hidden="true" />
                  <span>GitHub</span>
                  <ArrowUpRight
                    size={14}
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />
                </a>
              ) : null}

              {project.clientGithubLink ? (
                <a
                  href={project.clientGithubLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-editorial-outline"
                >
                  <FaGithub size={14} aria-hidden="true" />
                  <span>Client Repository</span>
                  <ArrowUpRight
                    size={14}
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />
                </a>
              ) : null}

              {project.backendGithubLink ? (
                <a
                  href={project.backendGithubLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-editorial-outline"
                >
                  <FaGithub size={14} aria-hidden="true" />
                  <span>Backend Repository</span>
                  <ArrowUpRight
                    size={14}
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />
                </a>
              ) : null}
            </div>
          </div>

          {project.demoCredentials ? (
            <div className="mt-8 border border-site bg-surface p-6">
              <div className="flex items-start gap-3.5">
                <LockKeyhole
                  className="mt-0.5 shrink-0 text-highlight"
                  size={18}
                  strokeWidth={1.6}
                  aria-hidden="true"
                />
                <div>
                  <p className="editorial-kicker text-highlight">
                    Demo Credentials
                  </p>
                  <p className="mt-2 whitespace-pre-line text-sm leading-7 text-normal">
                    {project.demoCredentials}
                  </p>
                </div>
              </div>
            </div>
          ) : null}
        </div>
      </div>
    </section>
  );
}
