import type { Metadata } from "next";
import { notFound } from "next/navigation";
import rawContent from "../../../../content.json";
import type { RawContent } from "@/types/content";
import { ProjectView } from "./ProjectView";

const projeto = (slug: string) => (rawContent as RawContent).projects.items.find((p) => p.slug === slug);

export function generateStaticParams() {
  return (rawContent as RawContent).projects.items.map((p) => ({ slug: p.slug }));
}

// Título, descrição e URL do próprio projeto: o card do LinkedIn e o Google não ficam com os da home.
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const p = projeto(slug);
  if (!p) notFound();
  const title = `${p.title.en} — Caio Caminha`;
  const url = `/projects/${slug}`;
  return {
    title,
    description: p.description.en,
    alternates: { canonical: url },
    openGraph: {
      title,
      description: p.description.en,
      url,
      siteName: "Caio Caminha",
      type: "article",
      // O openGraph daqui substitui o da raiz, então a imagem da raiz precisa vir junto.
      images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "Caio Nascimento Caminha — Data Engineer" }],
    },
  };
}

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  if (!projeto(slug)) notFound();
  return <ProjectView slug={slug} />;
}
