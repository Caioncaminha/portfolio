"use client";

import { FaGithub, FaLinkedin } from "react-icons/fa";
import { useLanguage } from "@/context/language-context";

// Mesma sequência da linha do pipeline no hero: origem, bronze, prata, ouro, warehouse.
const NODES = ["var(--muted)", "var(--bronze)", "var(--silver)", "var(--gold)", "var(--blue)"];

const iconLink =
  "rounded-sm text-text-2 transition-colors hover:text-blue focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue";

export function Footer() {
  const year = new Date().getFullYear();
  const { dict, raw } = useLanguage();

  return (
    <footer className="border-t border-border">
      <div className="mx-auto max-w-6xl px-4 py-10 md:px-6">
        <div className="flex items-center gap-3">
          <div aria-hidden="true" className="flex w-36 items-center">
            {NODES.map((color, i) => (
              <span key={color} className="flex flex-1 items-center last:flex-none">
                <span className="h-[7px] w-[7px] shrink-0 rounded-full border bg-bg" style={{ borderColor: color }} />
                {i < NODES.length - 1 && <span className="h-px flex-1 bg-muted/70" />}
              </span>
            ))}
          </div>
          <span className="font-mono text-xs text-green">{dict.ui.dagSuccess}</span>
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
          <p className="text-sm text-text-2">© {year} Caio Nascimento Caminha.</p>
          <div className="flex items-center gap-5">
            <a href="https://github.com/Caioncaminha" target="_blank" rel="noopener noreferrer" className={iconLink} aria-label="GitHub">
              <FaGithub size={20} />
            </a>
            <a
              href="https://linkedin.com/in/caionascimentocaminha"
              target="_blank"
              rel="noopener noreferrer"
              className={iconLink}
              aria-label="LinkedIn"
            >
              <FaLinkedin size={20} />
            </a>
          </div>
        </div>

        {raw.audio.tracks.length > 0 && (
          <p className="mt-3 text-xs text-text-2">
            {dict.ui.music}:{" "}
            <a
              href="https://freemusicarchive.org/music/holiznacc0/"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-sm underline underline-offset-2 hover:text-blue focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue"
            >
              HoliznaCC0
            </a>{" "}
            (CC0)
          </p>
        )}
      </div>
    </footer>
  );
}
