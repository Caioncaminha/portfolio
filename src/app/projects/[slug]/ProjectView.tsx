"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import { LuArrowLeft } from "react-icons/lu";
import { FaGithub } from "react-icons/fa";
import { useLanguage } from "@/context/language-context";
import { ImageModal } from "@/components/ui/image-modal";
import { RichText } from "@/components/ui/rich-text";

const backLink =
  "inline-flex items-center gap-2 rounded-sm text-sm text-text-2 transition-colors hover:text-blue focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue";

export function ProjectView({ slug }: { slug: string }) {
  const { dict } = useLanguage();
  const [zoom, setZoom] = React.useState<number | null>(null);
  const project = dict.projects.items.find((p) => p.slug === slug);

  const back = (
    <Link href="/#work" className={backLink}>
      <LuArrowLeft aria-hidden="true" />
      {dict.projects.backToProjects}
    </Link>
  );

  if (!project) {
    return (
      <div className="mx-auto flex min-h-[60vh] max-w-3xl flex-col items-start justify-center gap-6 px-4 md:px-6">
        <h1 className="text-3xl font-semibold tracking-tight text-text">{dict.projects.notFound}</h1>
        {back}
      </div>
    );
  }

  const images = [...(project.coverImage ? [project.coverImage] : []), ...(project.gallery ?? [])];

  return (
    <article className="mx-auto max-w-3xl px-4 pb-24 pt-12 md:px-6 md:pt-16">
      {back}

      <header className="mt-10">
        <p className="font-mono text-sm text-text-2">{project.org}</p>
        <h1 className="mt-3 text-4xl font-semibold tracking-tight text-text md:text-5xl">{project.title}</h1>
        <p className="mt-5 text-lg leading-relaxed text-text-2 md:text-xl">{project.description}</p>
        {(project.github || project.link) && (
          <div className="mt-6 flex flex-wrap gap-3">
            {project.github && (
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-md border border-border px-4 py-2 text-sm text-text transition-colors hover:border-blue hover:text-blue focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue"
              >
                <FaGithub aria-hidden="true" /> GitHub
              </a>
            )}
            {project.link && (
              <a
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center rounded-md bg-blue px-4 py-2 text-sm font-medium text-bg transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue"
              >
                {dict.projects.liveDemo}
              </a>
            )}
          </div>
        )}
      </header>

      {project.metrics.length > 0 && (
        <dl className="mt-10 grid gap-x-8 gap-y-6 border-y border-border py-6 sm:grid-cols-2">
          {project.metrics.map((m) => (
            <div key={m.label} className="flex flex-col-reverse justify-end gap-1">
              <dt className="text-sm leading-snug text-text-2">{m.label}</dt>
              <dd className="font-mono text-2xl font-medium tracking-tight text-text">{m.value}</dd>
            </div>
          ))}
        </dl>
      )}

      {project.coverImage && (
        <button
          type="button"
          onClick={() => setZoom(0)}
          aria-label={project.title}
          className="relative mt-10 block aspect-video w-full cursor-zoom-in overflow-hidden rounded-xl border border-border bg-surface focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue"
        >
          <Image src={project.coverImage} alt="" fill sizes="(min-width: 768px) 48rem, 100vw" className="object-contain p-2" priority />
        </button>
      )}

      <section className="mt-12">
        <h2 className="text-xl font-semibold tracking-tight text-text">{dict.projects.overview}</h2>
        <div className="mt-4 space-y-5 text-base text-text-2 md:text-lg">
          {project.fullDescription.map((paragraph, i) => (
            <RichText key={i} text={paragraph} />
          ))}
        </div>
      </section>

      {project.features.length > 0 && (
        <section className="mt-12">
          <h2 className="text-xl font-semibold tracking-tight text-text">{dict.projects.keyFeatures}</h2>
          <ul className="mt-4 space-y-3">
            {project.features.map((f) => (
              <li key={f} className="flex gap-3 leading-relaxed text-text-2">
                <span aria-hidden="true" className="mt-[0.6em] h-1.5 w-1.5 shrink-0 rounded-full bg-blue" />
                <span>{f}</span>
              </li>
            ))}
          </ul>
        </section>
      )}

      <section className="mt-12">
        <h2 className="text-xl font-semibold tracking-tight text-text">{dict.projects.techStack}</h2>
        <ul className="mt-4 flex flex-wrap gap-2">
          {project.tech.map((t) => (
            <li key={t} className="rounded-md border border-border px-2.5 py-1 font-mono text-xs text-text-2">
              {t}
            </li>
          ))}
        </ul>
      </section>

      {project.gallery && project.gallery.length > 0 && (
        <section className="mt-12">
          <h2 className="text-xl font-semibold tracking-tight text-text">{dict.projects.gallery}</h2>
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            {project.gallery.map((img, i) => (
              <button
                key={img}
                type="button"
                onClick={() => setZoom(images.indexOf(img))}
                aria-label={`${project.title} ${i + 1}`}
                className="relative block aspect-video cursor-zoom-in overflow-hidden rounded-lg border border-border bg-surface focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue"
              >
                <Image src={img} alt="" fill sizes="(min-width: 640px) 24rem, 100vw" className="object-contain p-1.5" />
              </button>
            ))}
          </div>
        </section>
      )}

      <div className="mt-16 border-t border-border pt-6">{back}</div>

      <ImageModal isOpen={zoom !== null} images={images} initialIndex={zoom ?? 0} onClose={() => setZoom(null)} />
    </article>
  );
}
