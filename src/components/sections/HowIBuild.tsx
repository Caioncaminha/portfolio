"use client";

import * as React from "react";
import Image from "next/image";
import { useLanguage } from "@/context/language-context";
import { ImageModal } from "@/components/ui/image-modal";

export function HowIBuild() {
  const { dict } = useLanguage();
  const [zoom, setZoom] = React.useState<number | null>(null);
  const diagrams = dict.howIBuild.diagrams;

  return (
    <section id="how-i-build" className="scroll-mt-14 border-t border-border bg-bg-deep">
      <div className="mx-auto max-w-6xl px-4 py-20 md:px-6 md:py-24">
        <h2 className="text-2xl font-semibold tracking-tight text-text md:text-3xl">{dict.howIBuild.title}</h2>
        <p className="mt-5 max-w-[65ch] text-lg leading-relaxed text-text-2">{dict.howIBuild.intro}</p>

        <div className="mt-12 space-y-12">
          {diagrams.map((d, i) => (
            <div key={d.src}>
              <button
                type="button"
                onClick={() => setZoom(i)}
                className="block w-full cursor-zoom-in rounded-xl border border-border bg-surface p-3 transition-colors hover:border-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue md:p-4"
              >
                <Image
                  src={d.src}
                  alt={d.alt}
                  width={0}
                  height={0}
                  sizes="(min-width: 1152px) 72rem, 100vw"
                  className="h-auto w-full rounded-md"
                />
              </button>
            </div>
          ))}
        </div>

        <h3 className="mt-16 text-lg font-semibold tracking-tight text-text">{dict.skills.title}</h3>
        <div className="mt-6 grid gap-x-12 gap-y-8 md:grid-cols-2">
          {dict.skills.categories.map((cat) => (
            <div key={cat.name}>
              <p className="text-sm text-text-2">{cat.name}</p>
              <ul className="mt-3 flex flex-wrap gap-2">
                {cat.items.map((item) => (
                  <li key={item.name} className="rounded-md border border-border px-2.5 py-1 font-mono text-xs text-text">
                    {item.name}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      <ImageModal
        isOpen={zoom !== null}
        images={diagrams.map((d) => d.src)}
        initialIndex={zoom ?? 0}
        onClose={() => setZoom(null)}
      />
    </section>
  );
}
