import { useEffect, useRef, useState } from "react";
import { Form, useActionData, useNavigate, useNavigation } from "react-router";
import type { Subject, Task } from "../../types/task";
import { NEW_SUBJECT, type taskFormAction } from "../../actions/taskActions";

interface TaskFormProps {
  subjects: Subject[];
  task: Task | null;
}

function FieldError({ message }: { message?: string }) {
  return message ? <span className="field-error">{message}</span> : null;
}

export default function TaskForm({ subjects, task }: TaskFormProps) {
  const actionData = useActionData<typeof taskFormAction>();
  const errors = actionData?.errors;
  const formRef = useRef<HTMLFormElement>(null);
  const isSaving = useNavigation().state === "submitting";
  const navigate = useNavigate()
  const [subject, setSubject] = useState(task?.subject ?? "");

  useEffect(() => {
    if (errors) formRef.current?.querySelector<HTMLElement>("[aria-invalid=true]")?.focus();
  }, [errors]);

  return (
    <Form ref={formRef} method="post" className="task-detail task-form" noValidate>
      <h1 className="task-detail__title">{task ? "แก้ไขงาน" : "เพิ่มงานใหม่"}</h1>

      <label>
        ชื่องาน
        <input name="title" defaultValue={task?.title} aria-invalid={!!errors?.title} />
        <FieldError message={errors?.title} />
      </label>

      <label>
        วิชา
        <select
          name="subject"
          value={subject}
          onChange={(e) => setSubject(e.target.value)}
          aria-invalid={!!errors?.subject}
        >
          <option value="" disabled>
            เลือกวิชา...
          </option>
          {subjects.map((s) => (
            <option key={s.id} value={s.code}>
              {s.code} {s.name}
            </option>
          ))}
          <option value={NEW_SUBJECT}>+ เพิ่มวิชาใหม่</option>
        </select>
        <FieldError message={errors?.subject} />
      </label>

      {subject === NEW_SUBJECT && (
        <div className="task-form__new-subject">
          <label>
            รหัสหรือชื่อย่อวิชา
            <input
              name="newSubjectCode"
              placeholder="เช่น INT251 หรือ คณิต"
              maxLength={20}
              autoFocus
              aria-invalid={!!errors?.newSubjectCode}
            />
            <FieldError message={errors?.newSubjectCode} />
          </label>
          <label>
            ชื่อเต็ม (ไม่ใส่ก็ได้)
            <input name="newSubjectName" placeholder="เช่น Frontend Development" maxLength={60} />
          </label>
        </div>
      )}

      <label>
        กำหนดส่ง
        <input
          type="date"
          name="dueDate"
          defaultValue={task?.dueDate}
          aria-invalid={!!errors?.dueDate}
        />
        <FieldError message={errors?.dueDate} />
      </label>

      <label>
        รายละเอียด
        <textarea name="description" rows={4} defaultValue={task?.description} />
      </label>

      <footer className="task-detail__actions">
        <button type="button" className="btn" onClick={() => navigate(-1)}>
          ยกเลิก
        </button>
        <button type="submit" className="btn btn--primary" disabled={isSaving}>
          {isSaving ? "กำลังบันทึก..." : "บันทึก"}
        </button>
      </footer>
    </Form>
  );
}
