import { AboutSection } from "@/components/public/about/about-section";
import { AchievementsSection } from "@/components/public/achievements/achievements-section";
import { CertificationsSection } from "@/components/public/certifications/certifications-section";
import { ContactSection } from "@/components/public/contact/contact-section";
import { EducationCertificationsSection } from "@/components/public/education/education-certifications-section";
import { ExperienceSection } from "@/components/public/experience/experience-section";
import { Footer } from "@/components/public/footer/footer";
import { HeroSection } from "@/components/public/hero/hero-section";
import { Navbar } from "@/components/public/navbar/navbar";
import { ProjectsSection } from "@/components/public/projects/projects-section";
import { ServicesSection } from "@/components/public/services/services-section";
import { SkillsSection } from "@/components/public/skills/skills-section";

import { portfolioData } from "@/data/portfolio";

export default function HomePage() {
  const portfolio = portfolioData;

  return (
    <div id="top" className="min-h-screen bg-site">
      <Navbar items={portfolio.navbar} />

      <main id="main-content">
        <HeroSection hero={portfolio.hero} />

        <AboutSection about={portfolio.about} />

        <ExperienceSection experiences={portfolio.experience} />

        <ProjectsSection projects={portfolio.projects} />

        <AchievementsSection achievements={portfolio.achievements || []} />

        <SkillsSection skills={portfolio.skills} />

        <EducationCertificationsSection education={portfolio.education} />

        <CertificationsSection certifications={portfolio.certifications} />

        <ServicesSection services={portfolio.services} />

        <ContactSection
          contactInfo={portfolio.contactInfo}
          socialLinks={portfolio.hero?.socialLinks || []}
        />
      </main>

      <Footer footer={portfolio.footer} />
    </div>
  );
}
