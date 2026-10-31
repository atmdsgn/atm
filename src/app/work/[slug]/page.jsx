import { notFound } from "next/navigation";
import { featuredProjects } from "../../../data/portfolio";
import CaseStudyClient from "../../../components/CaseStudyClient";

export function generateStaticParams() {
  return featuredProjects.map((project) => ({ slug: project.slug }));
}

export function generateMetadata({ params }) {
  const project = featuredProjects.find((item) => item.slug === params.slug);
  return project ? { title: `${project.name} — Adeyemo Taiwo M`, description: project.description } : {};
}

export default function CaseStudyPage({ params }) {
  const project = featuredProjects.find((item) => item.slug === params.slug);
  if (!project) notFound();
  return <CaseStudyClient project={project} />;
}
