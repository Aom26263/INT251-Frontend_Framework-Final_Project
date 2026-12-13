import { useLoaderData } from "react-router";
import type { tasksLoader } from "../loaders/tasksLoader";
import TaskCard from "../components/task/TaskCard";
import TaskFilter from "../components/task/TaskFilter";
import TaskSummaryBar from "../components/task/TaskSummaryBar";
import { useFilter } from "../context/filterContext";
import { getSubjectColor } from "../utils/subjectColor";
import { getTaskStatus, sortTasksByDueDate } from "../utils/taskStatus";

export default function TaskListPage() {
  const { tasks, subjects } = useLoaderData<typeof tasksLoader>();
  const { filter, dispatch } = useFilter();

  const visibleTasks = sortTasksByDueDate(tasks).filter(
    (task) =>
      (!filter.subject || task.subject === filter.subject) &&
      (!filter.status ||
        (filter.status === "pending"
          ? !task.submitted
          : getTaskStatus(task).kind === filter.status)),
  );

  return (
    <div>
      <h1 className="visually-hidden">งานทั้งหมด</h1>
      <TaskSummaryBar tasks={tasks} />
      <TaskFilter subjects={subjects} tasks={tasks} shown={visibleTasks.length} />

      {visibleTasks.length === 0 ? (
        <div className="task-empty">
          {tasks.length === 0 ? (
            <p>ยังไม่มีงาน กด "เพิ่มงานใหม่" ได้เลย</p>
          ) : (
            <>
              <p>ไม่มีงานที่ตรงกับตัวกรอง</p>
              <button type="button" className="btn" onClick={() => dispatch({ type: "reset" })}>
                ล้างตัวกรอง
              </button>
            </>
          )}
        </div>
      ) : (
        <section className="task-grid">
          {visibleTasks.map((task) => (
            <TaskCard
              key={task.id}
              task={task}
              subject={subjects.find((s) => s.code === task.subject)}
              color={getSubjectColor(task.subject, subjects)}
            />
          ))}
        </section>
      )}
    </div>
  );
}
