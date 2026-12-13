import { Link, useLoaderData } from "react-router";
import type { taskFormLoader } from "../loaders/tasksLoader";
import TaskForm from "../components/task/TaskForm";

export default function TaskFormPage() {
  const { subjects, task } = useLoaderData<typeof taskFormLoader>();

  return (
    <div className="detail-page">
      <nav className="breadcrumb" aria-label="breadcrumb">
        <Link to="/tasks">← งานทั้งหมด</Link>
        <span aria-hidden="true">/</span>
        <span aria-current="page">{task ? "แก้ไขงาน" : "เพิ่มงาน"}</span>
      </nav>

      <TaskForm key={task?.id ?? "new"} subjects={subjects} task={task} />
    </div>
  );
}
