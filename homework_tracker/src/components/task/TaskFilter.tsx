import { useFilter, type FilterState } from "../../context/filterContext";
import type { Subject, Task, TaskStatusKind } from "../../types/task";
import { STATUS_INFO } from "../../utils/taskStatus";

interface TaskFilterProps {
  subjects: Subject[];
  tasks: Task[];
  shown: number;
}

const STATUS_OPTIONS: { value: FilterState["status"]; icon?: string; label: string }[] = [
  { value: "", label: "ทั้งหมด" },
  { value: "pending", label: "ค้างอยู่" },
  ...(Object.keys(STATUS_INFO) as TaskStatusKind[]).map((kind) => ({
    value: kind,
    ...STATUS_INFO[kind],
  })),
];

export default function TaskFilter({ subjects, tasks, shown }: TaskFilterProps) {
  const { filter, dispatch } = useFilter();

  return (
    <div className="task-filter">
      <label className="task-filter__subject">
        <span>วิชา</span>
        <select
          value={filter.subject}
          onChange={(e) => dispatch({ type: "set-subject", subject: e.target.value })}
        >
          <option value="">ทุกวิชา ({tasks.length})</option>
          {subjects.map((s) => (
            <option key={s.id} value={s.code}>
              {s.code} {s.name} ({tasks.filter((t) => t.subject === s.code).length})
            </option>
          ))}
        </select>
      </label>

      <div className="task-filter__status" role="group" aria-label="กรองตามสถานะ">
        <span aria-hidden="true">สถานะ</span>
        {STATUS_OPTIONS.map(({ value, icon, label }) => (
          <button
            key={value}
            type="button"
            className="chip"
            aria-pressed={filter.status === value}
            onClick={() => dispatch({ type: "set-status", status: value })}
          >
            {icon && <span aria-hidden="true">{icon}</span>}
            {label}
          </button>
        ))}
      </div>

      <span className="task-filter__count" role="status">
        แสดง {shown} จาก {tasks.length} งาน
      </span>
    </div>
  );
}
