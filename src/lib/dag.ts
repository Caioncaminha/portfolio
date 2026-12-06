export type TaskState = "pending" | "running" | "success";

// running para a seção ativa, success para as já vistas, pending para o resto.
export function estadoTasks(ids: string[], ativo: string, vistos: ReadonlySet<string>): TaskState[] {
  return ids.map((id) => (id === ativo ? "running" : vistos.has(id) ? "success" : "pending"));
}
