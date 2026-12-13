import type { Subject } from "../types/task";

const COLORS = ["#2563eb", "#0f766e", "#7c3aed", "#be185d", "#a14f07", "#4d7c0f"];

export function getSubjectColor(code: string, subjects: Subject[]) {
  const index = subjects.findIndex((s) => s.code === code);
  return index === -1 ? "#475569" : COLORS[index % COLORS.length];
}
