import type { ReactNode } from "react";
import { Form } from "react-router";
import type { Task } from "../../types/task";

interface DeleteTaskFormProps {
  task: Task;
  className: string;
  children: ReactNode;
}

export default function DeleteTaskForm({ task, className, children }: DeleteTaskFormProps) {
  return (
    <Form
      method="post"
      action={`/tasks/${task.id}`}
      onSubmit={(e) => {
        if (!confirm(`ลบงาน "${task.title}" ใช่ไหม?`)) e.preventDefault();
      }}
    >
      <input type="hidden" name="intent" value="delete" />
      <button type="submit" className={className} title="ลบ" aria-label={`ลบ: ${task.title}`}>
        {children}
      </button>
    </Form>
  );
}
