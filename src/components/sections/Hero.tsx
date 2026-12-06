"use client";

import Image from "next/image";
import { HiDownload } from "react-icons/hi";
import { useLanguage } from "@/context/language-context";
import { FadeIn } from "@/components/motion/FadeIn";
import { NowRunning } from "@/components/motifs/NowRunning";
import { RunGrid } from "@/components/motifs/RunGrid";
import { PipelineLine } from "@/components/motifs/PipelineLine";

// Nomes das etapas do medalhão, como nos diagramas de cada idioma.
const PIPELINE = {
  en: ["source", "bronze", "silver", "gold", "warehouse"],
  pt: ["origem", "bronze", "prata", "ouro", "warehouse"],
};

export function Hero() {
  const { dict, language } = useLanguage();

  return (
    <section id="home" className="scroll-mt-14">
      <div className="mx-auto grid max-w-6xl gap-12 px-4 pb-14 pt-14 md:grid-cols-[minmax(0,1fr)_20rem] md:items-center md:gap-16 md:px-6 md:pb-20 md:pt-24 lg:grid-cols-[minmax(0,1fr)_22rem]">
        <FadeIn>
          <NowRunning label={dict.hero.badge} />
          <h1 className="mt-6 text-5xl font-semibold tracking-tight text-text md:text-7xl">Caio Caminha</h1>
          <p className="mt-3 font-mono text-lg text-blue md:text-xl">{dict.hero.role}</p>
          <p className="mt-6 max-w-[30ch] text-xl leading-snug text-text md:text-2xl">{dict.hero.headline}</p>
          <div className="mt-9 flex flex-wrap gap-3">
            <a
              href={dict.hero.cvPath}
              download
              className="inline-flex items-center gap-2 rounded-md bg-blue px-5 py-2.5 text-sm font-medium text-bg transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue"
            >
              <HiDownload aria-hidden="true" />
              {dict.hero.downloadCv}
            </a>
            <a
              href="#contact"
              className="inline-flex items-center rounded-md border border-border px-5 py-2.5 text-sm font-medium text-text transition-colors hover:border-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue"
            >
              {dict.hero.cta}
            </a>
          </div>
        </FadeIn>
        <FadeIn delay={0.15} className="w-full max-w-xs md:max-w-none">
          <div className="relative aspect-square overflow-hidden rounded-2xl border border-border bg-surface">
            <Image
              src={dict.hero.photo}
              alt="Caio Caminha"
              fill
              priority
              sizes="(min-width: 1024px) 22rem, (min-width: 768px) 20rem, 20rem"
              className="object-cover object-[50%_75%]"
            />
          </div>
          <RunGrid caption={dict.ui.runGrid} className="mt-6" />
        </FadeIn>
      </div>
      <PipelineLine labels={PIPELINE[language]} className="mx-auto max-w-6xl pb-16" />
    </section>
  );
}
