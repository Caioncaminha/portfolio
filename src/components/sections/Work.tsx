"use client";

import Link from "next/link";
import { useLanguage } from "@/context/language-context";

const titleLink =
  "rounded-sm after:absolute after:inset-0 group-hover:text-blue focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue";

export function Work() {
  const { dict } = useLanguage();
  const cases = dict.projects.items.filter((p) => p.kind === "case-study");
  const projects = dict.projects.items.filter((p) => p.kind !== "case-study");

  return (
    <section id="work" className="scroll-mt-14 border-t border-border">
      <div className="mx-auto max-w-6xl px-4 py-20 md:px-6 md:py-24">
        <h2 className="text-2xl font-semibold tracking-tight text-text md:text-3xl">{dict.projects.title}</h2>

        <div className="mt-12">
          {cases.map((p) => {
            const lead = p.metrics[0];
            return (
              <article
                key={p.slug}
                className="group relative grid gap-5 border-t border-border py-8 md:grid-cols-[minmax(0,1fr)_14rem] md:gap-12 md:py-10"
              >
                <div>
                  <p className="font-mono text-xs text-text-2">{p.org}</p>
                  <h3 className="mt-2 text-xl font-semibold tracking-tight text-text transition-colors md:text-2xl">
                    <Link href={`/projects/${p.slug}`} className={titleLink}>
                      {p.title}
                    </Link>
                  </h3>
                  <p className="mt-3 max-w-[62ch] leading-relaxed text-text-2">{p.description}</p>
                </div>
                {lead && (
                  <div className="md:pt-6 md:text-right">
                    <p className="font-mono text-3xl font-medium tracking-tight text-text">{lead.value}</p>
                    <p className="mt-1 text-sm leading-snug text-text-2">{lead.label}</p>
                  </div>
                )}
              </article>
            );
          })}
        </div>

        <div className="mt-10 grid gap-x-10 gap-y-10 md:grid-cols-3">
          {projects.map((p) => (
            <article key={p.slug} className="group relative border-t border-border pt-5">
              <p className="font-mono text-xs text-text-2">{p.org}</p>
              <h3 className="mt-2 text-lg font-semibold tracking-tight text-text transition-colors">
                <Link href={`/projects/${p.slug}`} className={titleLink}>
                  {p.title}
                </Link>
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-text-2">{p.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
