"use client";

import { FaGithub, FaLinkedin } from "react-icons/fa";
import { HiDownload } from "react-icons/hi";
import { useLanguage } from "@/context/language-context";

const rowLink =
  "inline-flex items-center gap-3 rounded-sm text-text transition-colors hover:text-blue focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue";

export function Contact() {
  const { dict, raw } = useLanguage();
  const c = dict.contact;

  return (
    <section id="contact" className="scroll-mt-14 border-t border-border bg-bg-deep">
      <div className="mx-auto grid max-w-6xl gap-12 px-4 py-20 md:grid-cols-2 md:px-6 md:py-28">
        <div>
          <h2 className="text-2xl font-semibold tracking-tight text-text md:text-3xl">{c.title}</h2>
          <p className="mt-5 max-w-[42ch] text-lg leading-relaxed text-text-2">{c.availability}</p>
          <a
            href={`mailto:${c.email}`}
            className="mt-8 inline-block rounded-sm font-mono text-lg text-blue underline decoration-blue/40 underline-offset-4 transition-colors hover:decoration-blue focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue md:text-xl"
          >
            {c.email}
          </a>
        </div>

        <ul className="self-end border-t border-border">
          <li className="border-b border-border py-4">
            <a href={c.linkedin} target="_blank" rel="noopener noreferrer" className={rowLink}>
              <FaLinkedin aria-hidden="true" className="text-text-2" /> LinkedIn
            </a>
          </li>
          <li className="border-b border-border py-4">
            <a href={c.github} target="_blank" rel="noopener noreferrer" className={rowLink}>
              <FaGithub aria-hidden="true" className="text-text-2" /> GitHub
            </a>
          </li>
          <li className="border-b border-border py-4">
            <a href={raw.hero.cvPath.en} download className={rowLink}>
              <HiDownload aria-hidden="true" className="text-text-2" /> {c.cvEn}
            </a>
          </li>
          <li className="border-b border-border py-4">
            <a href={raw.hero.cvPath.pt} download className={rowLink}>
              <HiDownload aria-hidden="true" className="text-text-2" /> {c.cvPt}
            </a>
          </li>
        </ul>
      </div>
    </section>
  );
}
