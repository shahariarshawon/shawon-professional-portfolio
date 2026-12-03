import { ArrowDownRight } from "lucide-react";

import { Reveal } from "@/components/shared/reveal";
import { SectionHeading } from "@/components/shared/section-heading";
import { TService } from "@/types/portfolio";

type TServicesSectionProps = {
  services: TService[];
};

export function ServicesSection({ services }: TServicesSectionProps) {
  const visibleServices = services
    .filter((service) => service.isEnabled !== false)
    .slice()
    .sort((a, b) => a.order - b.order);

  return (
    <section id="services" className="section-padding border-t border-site">
      <div className="container-custom">
        <Reveal>
          <SectionHeading
            index="08"
            eyebrow="Services"
            title="How I can contribute to your product and team."
            description="Focused engineering capabilities across full-stack web delivery, API architecture, data design, authentication, and AI-enabled software."
            meta={`${String(visibleServices.length).padStart(2, "0")} Capabilities`}
          />
        </Reveal>

        <Reveal delayMs={80}>
          <div className="mt-12 grid grid-cols-1 border-l border-t border-site md:mt-16 md:grid-cols-2 xl:grid-cols-3">
            {visibleServices.map((service, idx) => (
              <article
                key={service.id}
                className="flex flex-col justify-between border-b border-r border-site p-6 transition-colors duration-300 hover:bg-(--color-card) sm:p-8"
              >
                <div>
                  <p className="editorial-kicker tabular-nums text-muted">
                    {String(idx + 1).padStart(2, "0")} / Service
                  </p>

                  <h3 className="mt-5 text-xl font-bold leading-[1.25] tracking-[-0.02em] text-highlight">
                    {service.title}
                  </h3>

                  <p className="mt-4 text-sm leading-7 text-normal sm:text-[15px]">
                    {service.description}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </Reveal>

        <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-site pt-8">
          <p className="text-sm text-normal">
            Available for full-time roles, remote engineering teams, and select
            product builds.
          </p>

          <a href="#contact" className="btn-editorial">
            <span>Start a Conversation</span>
            <ArrowDownRight size={15} strokeWidth={1.75} aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
