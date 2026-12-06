"use client";

import { estadoTasks, type TaskState } from "@/lib/dag";
import { useDagProgress } from "@/hooks/use-dag-progress";
import { cn } from "@/lib/utils";

const NODE: Record<TaskState, string> = {
  running: "border-blue bg-blue ring-4 ring-blue/20",
  success: "border-green bg-green",
  pending: "border-muted bg-bg",
};

type Props = { ids: string[]; labels: string[] };

export function DagRail({ ids, labels }: Props) {
  const { ativo, vistos } = useDagProgress(ids);
  return <DagRailView ids={ids} labels={labels} ativo={ativo} vistos={vistos} />;
}

export function DagRailView({ ids, labels, ativo, vistos }: Props & { ativo: string; vistos: ReadonlySet<string> }) {
  const estados = estadoTasks(ids, ativo, vistos);

  return (
    <>
      {/* Desktop: coluna fixa à esquerda, um nó por seção. */}
      <nav aria-label="DAG" className="fixed left-6 top-1/2 z-40 hidden -translate-y-1/2 xl:block">
        <ol className="relative flex flex-col gap-5">
          <span aria-hidden="true" className="absolute bottom-1 left-[4px] top-1 w-px bg-muted/70" />
          {ids.map((id, i) => (
            <li key={id} className="relative">
              <a
                href={`#${id}`}
                aria-current={estados[i] === "running" ? "step" : undefined}
                className="group flex items-center gap-3 rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue"
              >
                <span
                  data-state={estados[i]}
                  className={cn("h-[9px] w-[9px] shrink-0 rounded-full border transition-colors duration-500", NODE[estados[i]])}
                />
                <span
                  className={cn(
                    "sr-only font-mono text-xs transition-colors min-[88rem]:not-sr-only",
                    estados[i] === "running" ? "text-text" : "text-text-2 group-hover:text-text",
                  )}
                >
                  {labels[i]}
                </span>
              </a>
            </li>
          ))}
        </ol>
      </nav>

      {/* Mobile e telas médias: faixa fina sob o cabeçalho, só pontos (decorativa; os links estão no menu). */}
      <div aria-hidden="true" className="sticky top-14 z-40 border-b border-border bg-bg/85 backdrop-blur-md xl:hidden">
        <div className="mx-auto flex h-3 max-w-6xl items-center px-4 md:px-6">
          {ids.map((id, i) => (
            <span key={id} className="flex flex-1 items-center last:flex-none">
              <span className={cn("h-1.5 w-1.5 shrink-0 rounded-full border transition-colors duration-500", NODE[estados[i]])} />
              {i < ids.length - 1 && <span className="h-px flex-1 bg-muted/70" />}
            </span>
          ))}
        </div>
      </div>
    </>
  );
}
