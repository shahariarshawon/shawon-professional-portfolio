import { Reveal } from "@/components/shared/reveal";
import { SectionHeading } from "@/components/shared/section-heading";
import { TAboutSection } from "@/types/portfolio";

type TAboutSectionProps = {
  about: TAboutSection | null;
};

export function AboutSection({ about }: TAboutSectionProps) {
  const quickFacts = (about?.quickFacts || [])
    .filter((fact) => fact.isEnabled !== false)
    .slice()
    .sort((a, b) => a.order - b.order);

  return (
    <section id="about" className="section-padding border-t border-site">
      <div className="container-custom">
        <Reveal>
          <SectionHeading
            index="01"
            eyebrow="About"
            title="From problem solving to end-to-end software delivery."
            description="Building reliable web applications across frontend interfaces, API architecture, data modeling, and AI-enabled systems."
            meta="Dhaka — Remote"
          />
        </Reveal>

        <div className="mt-12 grid gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left Ledger: Structured Facts */}
          <aside className="lg:col-span-4">
            <Reveal delayMs={60}>
              <p className="editorial-kicker text-muted">Profile Overview</p>

              <dl className="mt-4 divide-y divide-(--color-border) border-y border-site">
                {quickFacts.map((fact) => (
                  <div key={fact.id} className="py-4">
                    <dt className="editorial-kicker text-muted">
                      {fact.label}
                    </dt>
                    <dd className="mt-1.5 text-sm font-medium leading-6 text-highlight">
                      {fact.value}
                    </dd>
                  </div>
                ))}
              </dl>

              {about?.hobbies ? (
                <div className="mt-8 border-t border-site pt-6">
                  <p className="editorial-kicker text-muted">
                    Outside Engineering
                  </p>
                  <p className="mt-3 text-sm leading-7 text-normal">
                    {about.hobbies}
                  </p>
                </div>
              ) : null}
            </Reveal>
          </aside>

          {/* Right Editorial Narrative */}
          <div className="lg:col-span-8">
            <Reveal delayMs={120}>
              <div className="space-y-10">
                <div className="border-b border-site pb-8">
                  <p className="text-xl font-medium leading-[1.55] tracking-[-0.015em] text-highlight sm:text-2xl">
                    {about?.currentStatus ||
                      "I am a Full-Stack Software Engineer based in Dhaka, Bangladesh, building AI-enabled SaaS products, recruitment systems, and marketplace applications."}
                  </p>
                </div>

                <div className="grid gap-8 md:grid-cols-2 md:gap-10">
                  <div className="space-y-3">
                    <p className="editorial-kicker text-muted">
                      01 / Programming Journey
                    </p>
                    <p className="text-sm leading-[1.8] text-normal sm:text-[15px]">
                      {about?.programmingJourney}
                    </p>
                  </div>

                  <div className="space-y-3">
                    <p className="editorial-kicker text-muted">
                      02 / Engineering Craft
                    </p>
                    <p className="text-sm leading-[1.8] text-normal sm:text-[15px]">
                      {about?.workEnjoyment}
                    </p>
                  </div>

                  <div className="space-y-3">
                    <p className="editorial-kicker text-muted">
                      03 / Architecture &amp; AI Focus
                    </p>
                    <p className="text-sm leading-[1.8] text-normal sm:text-[15px]">
                      {about?.backendInterest}
                    </p>
                  </div>

                  <div className="space-y-3">
                    <p className="editorial-kicker text-muted">
                      04 / Mindset &amp; Direction
                    </p>
                    <p className="text-sm leading-[1.8] text-normal sm:text-[15px]">
                      {about?.personality} {about?.futurePlan}
                    </p>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
