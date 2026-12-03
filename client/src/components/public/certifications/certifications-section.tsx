import {
  ArrowUpRight,
  Award,
  BrainCircuit,
  BriefcaseBusiness,
  Code2,
  Database,
  GraduationCap,
  Landmark,
  Layers,
} from "lucide-react";
import { FaAmazon, FaMicrosoft } from "react-icons/fa";
import { SiClaude, SiGoogle, SiMeta, SiNvidia } from "react-icons/si";

import { Reveal } from "@/components/shared/reveal";
import { SectionHeading } from "@/components/shared/section-heading";
import { cn } from "@/lib/utils";
import { TCertification } from "@/types/portfolio";

type TCertificationsSectionProps = {
  certifications: TCertification[];
};

function getCertificationIcon(name: string, issuer: string) {
  const combined = `${issuer} ${name}`.toLowerCase();

  if (combined.includes("claude")) {
    return <SiClaude size={16} aria-hidden="true" />;
  }
  if (combined.includes("nvidia")) {
    return <SiNvidia size={16} aria-hidden="true" />;
  }
  if (combined.includes("meta")) {
    return <SiMeta size={16} aria-hidden="true" />;
  }
  if (combined.includes("google")) {
    return <SiGoogle size={15} aria-hidden="true" />;
  }
  if (combined.includes("microsoft") || combined.includes("azure")) {
    return <FaMicrosoft size={15} aria-hidden="true" />;
  }
  if (combined.includes("amazon")) {
    return <FaAmazon size={16} aria-hidden="true" />;
  }
  if (combined.includes("ibm") || combined.includes("sql")) {
    return <Database size={16} strokeWidth={1.7} aria-hidden="true" />;
  }
  if (combined.includes("deeplearning")) {
    return <BrainCircuit size={16} strokeWidth={1.7} aria-hidden="true" />;
  }
  if (combined.includes("jpmorgan")) {
    return <Landmark size={16} strokeWidth={1.7} aria-hidden="true" />;
  }
  if (combined.includes("deloitte")) {
    return <BriefcaseBusiness size={16} strokeWidth={1.7} aria-hidden="true" />;
  }
  if (combined.includes("programming hero")) {
    return <Code2 size={16} strokeWidth={1.7} aria-hidden="true" />;
  }
  if (combined.includes("simplilearn")) {
    return <GraduationCap size={16} strokeWidth={1.7} aria-hidden="true" />;
  }
  if (combined.includes("full-stack")) {
    return <Layers size={16} strokeWidth={1.7} aria-hidden="true" />;
  }

  return <Award size={16} strokeWidth={1.7} aria-hidden="true" />;
}

export function CertificationsSection({
  certifications,
}: TCertificationsSectionProps) {
  const visibleCertifications = certifications
    .filter((item) => item.isEnabled !== false)
    .slice()
    .sort((a, b) => a.order - b.order);

  if (!visibleCertifications.length) {
    return null;
  }

  return (
    <section
      id="certifications"
      className="section-padding border-t border-site"
    >
      <div className="container-custom">
        <Reveal>
          <SectionHeading
            index="07"
            eyebrow="Certifications"
            title="Courses, certifications, and technical simulations."
            description="Completed coursework and simulations across AI engineering, prompt design, front-end development, cloud storage, databases, and industry practice."
            meta={`${String(visibleCertifications.length).padStart(2, "0")} Completed`}
          />
        </Reveal>

        <Reveal delayMs={80}>
          <div className="mt-12 grid grid-cols-1 border-l border-t border-site md:mt-16 md:grid-cols-2 lg:grid-cols-3">
            {visibleCertifications.map((item, idx) => {
              const indexLabel = String(idx + 1).padStart(2, "0");
              const issuer = item.issuingOrganization?.trim();
              const isRemainder =
                visibleCertifications.length % 3 === 1 &&
                idx === visibleCertifications.length - 1;

              return (
                <article
                  key={item.id}
                  className={cn(
                    "group flex flex-col justify-between border-b border-r border-site p-5 transition-colors duration-200 hover:bg-(--color-card) sm:p-6",
                    isRemainder && "lg:col-span-3",
                  )}
                >
                  <div>
                    <div className="flex items-center justify-between gap-4">
                      <span className="editorial-kicker tabular-nums text-muted">
                        {indexLabel}
                      </span>

                      <span className="inline-flex h-8 w-8 items-center justify-center border border-site bg-site text-highlight transition-colors duration-200 group-hover:border-(--color-highlight)">
                        {getCertificationIcon(item.name, issuer || "")}
                      </span>
                    </div>

                    {issuer ? (
                      <p className="mt-5 editorial-kicker text-muted">
                        {issuer}
                      </p>
                    ) : null}

                    <h3
                      className={cn(
                        "text-lg font-semibold leading-[1.35] tracking-[-0.015em] text-highlight",
                        issuer ? "mt-2" : "mt-5",
                      )}
                    >
                      {item.name}
                    </h3>
                  </div>

                  {item.credentialLink ? (
                    <div className="mt-5 border-t border-site pt-4">
                      <a
                        href={item.credentialLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="editorial-link gap-1.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-highlight"
                      >
                        <span>View Credential</span>
                        <ArrowUpRight
                          size={13}
                          strokeWidth={1.75}
                          aria-hidden="true"
                        />
                      </a>
                    </div>
                  ) : null}
                </article>
              );
            })}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
