import { data, type LoaderFunctionArgs } from "react-router";
import { getSubjects, getTask, getTasks } from "../api/taskAPI";
import { HttpError } from "../api/client";
import type { Task } from "../types/task";

function notFound(err: unknown): never {
  if (err instanceof HttpError && err.status === 404) {
    throw data("Task not found", { status: 404 });
  }
  throw err;
}

export async function tasksLoader({ request }: LoaderFunctionArgs) {
  const [tasks, subjects] = await Promise.all([
    getTasks(request.signal),
    getSubjects(request.signal),
  ]);
  return { tasks, subjects };
}

export async function taskLoader({ request, params }: LoaderFunctionArgs) {
  if (!params.id) throw data("Missing id", { status: 400 });
  try {
    const [task, subjects] = await Promise.all([
      getTask(params.id, request.signal),
      getSubjects(request.signal),
    ]);
    return { task, subjects };
  } catch (err) {
    notFound(err);
  }
}


export async function taskFormLoader({ request, params }: LoaderFunctionArgs) {
  try {
    const [subjects, task] = await Promise.all([
      getSubjects(request.signal),
      params.id ? getTask(params.id, request.signal) : Promise.resolve(null),
    ]);
    return { subjects, task: task as Task | null };
  } catch (err) {
    notFound(err);
  }
}
