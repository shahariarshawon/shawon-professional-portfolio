import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import Link from "next/link";

import { TProject } from "@/types/portfolio";

type TProjectCTAProps = {
  otherProjects?: TProject[];
};

export function ProjectCTA({ otherProjects = [] }: TProjectCTAProps) {
  return (
    <>
      {otherProjects.length ? (
        <section className="section-padding border-t border-site">
          <div className="container-custom">
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-site pb-6">
              <div>
                <p className="editorial-kicker text-muted">
                  <span className="text-highlight">06 /</span> Continue Exploring
                </p>
                <h2 className="mt-2 text-2xl font-bold tracking-[-0.025em] text-highlight">
                  Other Selected Projects
                </h2>
              </div>

              <Link
                href="/#projects"
                className="editorial-link text-[11px] font-semibold uppercase tracking-[0.16em] text-highlight"
              >
                <span>All Selected Work</span>
                <ArrowUpRight size={13} className="ml-1" aria-hidden="true" />
              </Link>
            </div>

            <div className="divide-y divide-(--color-border)">
              {otherProjects.map((item) => (
                <Link
                  key={item.id}
                  href={`/projects/${item.slug}`}
                  className="group grid gap-4 py-8 transition-colors duration-200 hover:bg-(--color-card) sm:px-4 md:grid-cols-12 md:items-center"
                >
                  <span className="editorial-kicker tabular-nums text-muted md:col-span-2">
                    {String(item.order).padStart(2, "0")} / Project
                  </span>

                  <div className="md:col-span-8">
                    <h3 className="text-xl font-bold tracking-[-0.02em] text-highlight sm:text-2xl">
                      {item.name}
                    </h3>
                    <p className="mt-2 line-clamp-2 text-sm leading-6 text-normal">
                      {item.shortDescription}
                    </p>
                  </div>

                  <div className="flex items-center md:col-span-2 md:justify-end">
                    <span className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-highlight">
                      <span>View Case Study</span>
                      <ArrowRight
                        size={14}
                        strokeWidth={1.75}
                        className="transition-transform duration-200 group-hover:translate-x-1"
                        aria-hidden="true"
                      />
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      <section className="section-padding border-t border-site">
        <div className="container-custom">
          <div className="grid gap-8 border border-site bg-surface p-8 md:grid-cols-12 md:items-center md:p-12">
            <div className="md:col-span-7">
              <p className="editorial-kicker text-muted">Next Step</p>

              <h2 className="mt-3 text-3xl font-bold tracking-[-0.03em] text-highlight sm:text-4xl">
                Interested in collaborating on a product or role?
              </h2>

              <p className="mt-4 max-w-xl text-sm leading-7 text-normal sm:text-base">
                Available for full-stack software engineering, backend API
                architecture, database design, and AI-enabled SaaS delivery.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-4 md:col-span-5 md:justify-end">
              <Link href="/#contact" className="btn-editorial">
                <span>Contact Me</span>
                <ArrowUpRight size={14} strokeWidth={1.75} aria-hidden="true" />
              </Link>

              <Link href="/#projects" className="btn-editorial-outline">
                <ArrowLeft size={14} strokeWidth={1.75} aria-hidden="true" />
                <span>All Projects</span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
