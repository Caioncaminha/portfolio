import rawContent from "../../../../content.json";
import type { RawContent } from "@/types/content";
import { ProjectView } from "./ProjectView";

export function generateStaticParams() {
  return (rawContent as RawContent).projects.items.map((p) => ({ slug: p.slug }));
}

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  return <ProjectView slug={slug} />;
}
