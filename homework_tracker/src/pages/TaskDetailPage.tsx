import { Link, useLoaderData } from "react-router";
import type { taskLoader } from "../loaders/tasksLoader";
import TaskDetailCard from "../components/task/TaskDetailCard";
import { getSubjectColor } from "../utils/subjectColor";

export default function TaskDetailPage() {
  const { task, subjects } = useLoaderData<typeof taskLoader>();
  const subject = subjects.find((s) => s.code === task.subject);

  return (
    <div className="detail-page">
      <nav className="breadcrumb" aria-label="breadcrumb">
        <Link to="/tasks">← งานทั้งหมด</Link>
        <span aria-hidden="true">/</span>
        <span aria-current="page">{task.title}</span>
      </nav>

      <TaskDetailCard
        task={task}
        subject={subject}
        color={getSubjectColor(task.subject, subjects)}
      />
    </div>
  );
}
