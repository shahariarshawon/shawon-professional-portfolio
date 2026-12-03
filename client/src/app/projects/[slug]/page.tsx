import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { ProjectDetailsView } from "@/components/public/project-details/project-details-view";
import { siteConfig } from "@/constants/site";
import { portfolioData } from "@/data/portfolio";
import { projectsData } from "@/data/projects";
import type { TProject } from "@/types/portfolio";

export const dynamicParams = false;

type TProjectDetailsPageProps = {
  params: Promise<{
    slug: string;
  }>;
};

function findProject(slug: string): TProject | undefined {
  return projectsData.find(
    (project) => project.isEnabled && project.slug === slug
  );
}

export function generateStaticParams() {
  return projectsData
    .filter((project) => project.isEnabled)
    .map((project) => ({
      slug: project.slug,
    }));
}

export async function generateMetadata({
  params,
}: TProjectDetailsPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = findProject(slug);

  if (!project) {
    return {
      title: `Project Not Found | ${siteConfig.shortName}`,
      description: "The requested project could not be found.",
      robots: {
        index: false,
        follow: false,
      },
    };
  }

  const projectUrl = `${siteConfig.url}/projects/${project.slug}`;

  const imagePath = project.images?.[0]?.url;

  const imageUrl = imagePath
    ? new URL(imagePath, siteConfig.url).toString()
    : undefined;

  return {
    title: `${project.name} | ${siteConfig.shortName}`,
    description: project.shortDescription,

    keywords: [
      project.name,
      ...project.techStack,
      "Software Engineering Project",
      "Full-Stack Project",
    ],

    alternates: {
      canonical: projectUrl,
    },

    openGraph: {
      title: `${project.name} | ${siteConfig.shortName}`,
      description: project.shortDescription,
      url: projectUrl,
      type: "article",
      images: imageUrl
        ? [
            {
              url: imageUrl,
              alt: project.images?.[0]?.altText || project.name,
            },
          ]
        : undefined,
    },

    twitter: {
      card: "summary_large_image",
      title: `${project.name} | ${siteConfig.shortName}`,
      description: project.shortDescription,
      images: imageUrl ? [imageUrl] : undefined,
    },
  };
}

export default async function ProjectDetailsPage({
  params,
}: TProjectDetailsPageProps) {
  const { slug } = await params;

  const project = findProject(slug);

  if (!project) {
    notFound();
  }

  const otherProjects = projectsData
    .filter((item) => item.isEnabled && item.slug !== project.slug)
    .slice()
    .sort((a, b) => a.order - b.order);

  return (
    <ProjectDetailsView
      project={project}
      otherProjects={otherProjects}
      navbar={portfolioData.navbar}
      footer={portfolioData.footer}
    />
  );
}