import type { Task } from "../../types/task";
import { summarizeTasks } from "../../utils/taskStatus";

export default function TaskSummaryBar({ tasks }: { tasks: Task[] }) {
  const { pending, overdue, submitted } = summarizeTasks(tasks);

  return (
    <dl className="task-summary" aria-label="สรุปงาน">
      <div className="task-summary__item task-summary__item--pending">
        <dt>งานค้าง</dt>
        <dd>{pending}</dd>
      </div>
      <div className="task-summary__item task-summary__item--overdue">
        <dt>เลยกำหนด</dt>
        <dd>{overdue}</dd>
      </div>
      <div className="task-summary__item task-summary__item--submitted">
        <dt>ส่งแล้ว</dt>
        <dd>{submitted}</dd>
      </div>
    </dl>
  );
}
