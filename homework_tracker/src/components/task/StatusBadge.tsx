import type { TaskStatusKind } from "../../types/task";
import { STATUS_INFO } from "../../utils/taskStatus";

export default function StatusBadge({ kind }: { kind: TaskStatusKind }) {
  const { icon, label } = STATUS_INFO[kind];
  return (
    <span className={`status-badge status-badge--${kind}`}>
      <span aria-hidden="true">{icon}</span>
      {label}
    </span>
  );
}
