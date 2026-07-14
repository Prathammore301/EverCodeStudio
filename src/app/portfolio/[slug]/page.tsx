import { notFound } from "next/navigation";
import { GlobalFooter } from "@/components/layout/GlobalFooter";
import { CaseStudyPage } from "@/components/portfolio/CaseStudyPage";
import { getAllProjectSlugs, getProjectBySlug } from "@/data/portfolio";
import { createPageMetadata } from "@/seo/metadata";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return getAllProjectSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return {};

  return createPageMetadata({
    title: `${project.title} — Case Study`,
    description: project.description,
    path: `/portfolio/${slug}`,
  });
}

export default async function CaseStudyRoutePage({ params }: PageProps) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) notFound();

  return (
    <main>
      <CaseStudyPage project={project} />
      <GlobalFooter />
    </main>
  );
}
