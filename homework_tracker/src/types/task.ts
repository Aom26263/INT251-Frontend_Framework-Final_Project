export interface Subject {
  id: string;
  code: string; // e.g. "INT251"
  name: string; // e.g. "Frontend Development"
}

export interface Task {
  id: string;
  title: string;
  subject: string; // Subject.code
  dueDate: string; // "YYYY-MM-DD"
  description: string;
  submitted: boolean;
}

// Data sent when creating/editing (json-server generates id itself)
export type TaskInput = Omit<Task, "id">;

export type SubjectInput = Omit<Subject, "id">;

export type TaskStatusKind = "overdue" | "urgent" | "ok" | "submitted";

export interface TaskStatus {
  kind: TaskStatusKind;
  countdown: string; // "เหลืออีก 2 วัน" / "เลยมาแล้ว 1 วัน"
}

export interface TaskSummary {
  pending: number; // ค้าง (not submitted yet, including overdue)
  overdue: number; // เลยกำหนด
  submitted: number; // ส่งแล้ว
}
