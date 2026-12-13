import type { CSSProperties } from "react";
import { Link, useFetcher } from "react-router";
import type { Subject, Task } from "../../types/task";
import { formatShortDate, getTaskStatus } from "../../utils/taskStatus";
import Icon from "../ui/Icon";
import DeleteTaskForm from "./DeleteTaskForm";
import StatusBadge from "./StatusBadge";

interface TaskCardProps {
  task: Task;
  subject?: Subject;
  color: string;
}

export default function TaskCard({ task, subject, color }: TaskCardProps) {
  const fetcher = useFetcher();
  const submitted = fetcher.formData
    ? fetcher.formData.get("submitted") === "true"
    : task.submitted;
  const status = getTaskStatus({ ...task, submitted });

  return (
    <article
      className={`task-card task-card--${status.kind}`}
      style={{ "--subject": color } as CSSProperties}
    >
      <div className="task-card__top">
        <span className="subject-tag" title={subject?.name}>
          {task.subject}
        </span>
        <StatusBadge kind={status.kind} />
      </div>

      <h2 className="task-card__title">
        <Link to={`/tasks/${task.id}`} className="task-card__link">
          {task.title}
        </Link>
      </h2>

      <div className="task-card__bottom">
        <div className="task-card__when">
          <span className="task-card__countdown">{status.countdown}</span>
          <span className="task-card__due">กำหนดส่ง {formatShortDate(task.dueDate)}</span>
        </div>

        <div className="task-card__actions">
          <fetcher.Form method="post" action={`/tasks/${task.id}`}>
            <input type="hidden" name="intent" value="toggle-submitted" />
            <input type="hidden" name="submitted" value={String(!submitted)} />
            <button
              type="submit"
              className={submitted ? "btn" : "btn btn--primary"}
              disabled={fetcher.state !== "idle"}
              aria-label={`${submitted ? "ยกเลิกการส่ง" : "ส่งแล้ว"}: ${task.title}`}
            >
              <Icon name={submitted ? "undo" : "check"} />
              {submitted ? "ยกเลิกการส่ง" : "ส่งแล้ว"}
            </button>
          </fetcher.Form>
          <Link
            to={`/tasks/${task.id}/edit`}
            className="btn btn--icon"
            title="แก้ไข"
            aria-label={`แก้ไข: ${task.title}`}
          >
            <Icon name="pencil" />
          </Link>
          <DeleteTaskForm task={task} className="btn btn--icon btn--danger">
            <Icon name="trash" />
          </DeleteTaskForm>
        </div>
      </div>
    </article>
  );
}
