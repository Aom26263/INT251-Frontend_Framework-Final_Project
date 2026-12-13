import { data, redirect, type ActionFunctionArgs } from "react-router";
import {
  createSubject,
  createTask,
  deleteTask,
  getSubjects,
  patchTask,
  setTaskSubmitted,
} from "../api/taskAPI";

export const NEW_SUBJECT = "__new__";

interface TaskFormErrors {
  title?: string; 
  subject?: string; 
  newSubjectCode?: string;
  dueDate?: string;
}

async function findOrCreateSubject(code: string, name: string) {
  const subjects = await getSubjects();
  const existing = subjects.find((s) => s.code.toLowerCase() === code.toLowerCase());
  return existing ?? createSubject({ code, name });
}

export async function taskDetailAction({ request, params }: ActionFunctionArgs) {
  if (!params.id) throw data("Missing id", { status: 400 });

  const formData = await request.formData();
  const intent = formData.get("intent");

  switch (intent) {
    case "toggle-submitted":
      await setTaskSubmitted(params.id, formData.get("submitted") === "true");
      return null;

    case "delete":
      await deleteTask(params.id);
      return redirect("/tasks");

    default:
      throw data(`Unknown intent: ${String(intent)}`, { status: 400 });
  }
}

export async function taskFormAction({ request, params }: ActionFunctionArgs) {
  const formData = await request.formData();
  const text = (key: string) => String(formData.get(key) ?? "").trim();

  const isNewSubject = text("subject") === NEW_SUBJECT;

  const values = {
    title: text("title"),
    subject: isNewSubject ? text("newSubjectCode") : text("subject"),
    dueDate: text("dueDate"),
    description: text("description"),
  };

  const errors: TaskFormErrors = {};
  if (!values.title) errors.title = "กรุณากรอกชื่องาน";
  if (!values.subject) {
    if (isNewSubject) errors.newSubjectCode = "กรุณากรอกรหัสหรือชื่อย่อวิชา";
    else errors.subject = "กรุณาเลือกวิชา";
  }
  if (!values.dueDate) errors.dueDate = "กรุณาเลือกวันกำหนดส่ง";

  if (Object.keys(errors).length > 0) {
    return data({ errors }, { status: 400 });
  }

  if (isNewSubject) {
    const subject = await findOrCreateSubject(values.subject, text("newSubjectName"));
    values.subject = subject.code;
  }

  if (params.id) {
    await patchTask(params.id, values);
    return redirect("/tasks");
  }

  await createTask({ ...values, submitted: false });
  return redirect("/tasks");
}
