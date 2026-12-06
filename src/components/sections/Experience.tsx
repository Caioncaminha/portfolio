"use client";

import { useLanguage } from "@/context/language-context";
import { RichText } from "@/components/ui/rich-text";

const textLink =
  "rounded-sm underline decoration-border underline-offset-4 transition-colors hover:text-blue hover:decoration-blue focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue";

export function Experience() {
  const { dict } = useLanguage();

  return (
    <section id="experience" className="scroll-mt-14 border-t border-border">
      <div className="mx-auto max-w-6xl px-4 py-20 md:px-6 md:py-24">
        <h2 className="text-2xl font-semibold tracking-tight text-text md:text-3xl">{dict.experience.title}</h2>
        <p className="mt-5 max-w-[65ch] text-lg leading-relaxed text-text-2">{dict.about.summary}</p>

        <ol className="mt-14">
          {dict.experience.jobs.map((job) => (
            <li
              key={job.company}
              className="grid gap-3 border-t border-border py-8 md:grid-cols-[12rem_minmax(0,1fr)] md:gap-12 md:py-10"
            >
              <div className="font-mono text-sm text-text-2">
                <p>{job.period}</p>
                <p className="mt-1 text-xs">{job.location}</p>
              </div>
              <div>
                <h3 className="text-xl font-semibold tracking-tight text-text">
                  {job.role}{" "}
                  <span className="font-normal text-text-2">
                    {"· "}
                    {job.url ? (
                      <a href={job.url} target="_blank" rel="noopener noreferrer" className={textLink}>
                        {job.company}
                      </a>
                    ) : (
                      job.company
                    )}
                  </span>
                </h3>
                <RichText text={job.description} className="mt-4 max-w-[68ch] text-text-2" />
                <ul className="mt-5 flex flex-wrap gap-2">
                  {job.skills.map((s) => (
                    <li key={s} className="rounded-md border border-border px-2.5 py-1 font-mono text-xs text-text-2">
                      {s}
                    </li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ol>

        <div className="grid gap-3 border-t border-border pt-8 md:grid-cols-[12rem_minmax(0,1fr)] md:gap-12">
          <h3 className="font-mono text-sm text-text-2">{dict.education.title}</h3>
          <div className="space-y-6">
            {dict.education.items.map((item) => (
              <div key={item.institution}>
                <p className="font-semibold text-text">{item.degree}</p>
                <p className="mt-1 text-sm text-text-2">
                  <a href={item.url} target="_blank" rel="noopener noreferrer" className={textLink}>
                    {item.institution}
                  </a>
                  {`, ${item.status}, ${item.graduation}`}
                </p>
              </div>
            ))}
            {dict.education.certifications.length > 0 && (
              <ul className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-text-2">
                {dict.education.certifications.map((c) => (
                  <li key={c.name}>
                    <a href={c.url} target="_blank" rel="noopener noreferrer" className={textLink}>
                      {c.name}
                    </a>{" "}
                    <span className="font-mono text-xs">({c.issuer}, {c.date})</span>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
