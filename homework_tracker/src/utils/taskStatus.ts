import type {
  Task,
  TaskStatus,
  TaskStatusKind,
  TaskSummary,
} from "../types/task";

const DAY_MS = 24 * 60 * 60 * 1000;
const URGENT_DAYS = 2;

export const STATUS_INFO: Record<
  TaskStatusKind,
  { icon: string; label: string }
> = {
  overdue: { icon: "🔴", label: "เลยกำหนด" },
  urgent: { icon: "🟠", label: "ใกล้ส่ง" },
  ok: { icon: "🟢", label: "ยังมีเวลา" },
  submitted: { icon: "✅", label: "ส่งแล้ว" },
};

function parseDate(ymd: string) {
  const [y, m, d] = ymd.split("-").map(Number);
  return new Date(y, m - 1, d);
}

function startOfToday() {
  const now = new Date();
  return new Date(now.getFullYear(), now.getMonth(), now.getDate());
}

export function daysUntil(dueDate: string) {
  return Math.round(
    (parseDate(dueDate).getTime() - startOfToday().getTime()) / DAY_MS,
  );
}

export function getTaskStatus(task: Task): TaskStatus {
  const days = daysUntil(task.dueDate);

  if (task.submitted) {
    return { kind: "submitted", countdown: "เรียบร้อย" };
  }
  if (days < 0) {
    return { kind: "overdue", countdown: `เลยมาแล้ว ${-days} วัน` };
  }
  if (days === 0) {
    return { kind: "urgent", countdown: "ต้องส่งวันนี้!" };
  }
  if (days <= URGENT_DAYS) {
    return {
      kind: "urgent",
      countdown: days === 1 ? "ต้องส่งพรุ่งนี้" : `เหลืออีก ${days} วัน`,
    };
  }
  return { kind: "ok", countdown: `เหลืออีก ${days} วัน` };
}

export function formatShortDate(ymd: string) {
  const date = parseDate(ymd);
  const weekday = date
    .toLocaleDateString("th-TH", { weekday: "long" })
    .replace("วัน", "");
  const dayMonth = date.toLocaleDateString("th-TH", {
    day: "numeric",
    month: "short",
  });
  return `${weekday} ${dayMonth}`;
}

function formatFull(date: Date) {
  return date.toLocaleDateString("th-TH", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

export function formatFullThaiDate(ymd: string) {
  return formatFull(parseDate(ymd));
}

export function formatToday() {
  return formatFull(startOfToday());
}

export function summarizeTasks(tasks: Task[]): TaskSummary {
  const pending = tasks.filter((t) => !t.submitted);
  return {
    pending: pending.length,
    overdue: pending.filter((t) => daysUntil(t.dueDate) < 0).length,
    submitted: tasks.length - pending.length,
  };
}

export function sortTasksByDueDate(tasks: Task[]) {
  return [...tasks].sort(
    (a, b) =>
      Number(a.submitted) - Number(b.submitted) ||
      a.dueDate.localeCompare(b.dueDate),
  );
}
