import type { CSSProperties } from "react";
import { Link, useFetcher } from "react-router";
import type { Subject, Task } from "../../types/task";
import { formatFullThaiDate, getTaskStatus } from "../../utils/taskStatus";
import Icon from "../ui/Icon";
import DeleteTaskForm from "./DeleteTaskForm";
import StatusBadge from "./StatusBadge";

interface TaskDetailCardProps {
  task: Task;
  subject?: Subject;
  color: string;
}

export default function TaskDetailCard({ task, subject, color }: TaskDetailCardProps) {
  const fetcher = useFetcher();

  const submitted = fetcher.formData
    ? fetcher.formData.get("submitted") === "true"
    : task.submitted;
  const status = getTaskStatus({ ...task, submitted });
  const isSaving = fetcher.state !== "idle";

  return (
    <article
      className={`task-detail task-detail--${status.kind}`}
      style={{ "--subject": color } as CSSProperties}
    >
      {/* subject + status */}
      <header className="task-detail__header">
        <div className="task-detail__subject">
          <span className="subject-tag">{task.subject}</span>
          {subject && <span className="task-detail__subject-name">{subject.name}</span>}
        </div>
        <StatusBadge kind={status.kind} />
      </header>

      <h1 className="task-detail__title">{task.title}</h1>

      {/* the most important info, big */}
      <div className="task-detail__due">
        <strong className="task-detail__countdown">
          {status.kind === "submitted" ? "ส่งเรียบร้อยแล้ว" : status.countdown}
        </strong>
        <span>กำหนดส่ง {formatFullThaiDate(task.dueDate)}</span>
      </div>

      <section className="task-detail__section">
        <h2>รายละเอียด</h2>
        {task.description ? (
          <p className="task-detail__desc">{task.description}</p>
        ) : (
          <p className="task-detail__empty">ไม่มีรายละเอียด</p>
        )}
      </section>

      <footer className="task-detail__actions">
        <fetcher.Form method="post">
          <input type="hidden" name="intent" value="toggle-submitted" />
          <input type="hidden" name="submitted" value={String(!submitted)} />
          <button
            type="submit"
            className={submitted ? "btn" : "btn btn--primary"}
            disabled={isSaving}
          >
            <Icon name={submitted ? "undo" : "check"} />
            {submitted ? "ยกเลิกการส่ง" : "ส่งแล้ว"}
          </button>
        </fetcher.Form>

        <div className="task-detail__actions-right">
          <Link to={`/tasks/${task.id}/edit`} className="btn">
            <Icon name="pencil" />
            แก้ไข
          </Link>
          <DeleteTaskForm task={task} className="btn btn--danger">
            <Icon name="trash" />
            ลบ
          </DeleteTaskForm>
        </div>
      </footer>
    </article>
  );
}
