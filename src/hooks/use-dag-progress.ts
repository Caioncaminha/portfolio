"use client";

import { useEffect, useState } from "react";
import { useActiveSection } from "@/hooks/use-active-section";

// Acumula toda seção que já foi ativa. No fim da página a run termina:
// nenhuma task fica running, e as vistas ficam success.
export function useDagProgress(ids: string[]): { ativo: string; vistos: ReadonlySet<string> } {
  const secao = useActiveSection(ids);
  const [vistos, setVistos] = useState<ReadonlySet<string>>(() => new Set());
  const [noFim, setNoFim] = useState(false);

  if (secao && !vistos.has(secao)) {
    setVistos(new Set(vistos).add(secao));
  }

  useEffect(() => {
    const onScroll = () => {
      const fim = document.documentElement.scrollHeight - 2;
      setNoFim(window.scrollY + window.innerHeight >= fim);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return { ativo: noFim ? "" : secao, vistos };
}
