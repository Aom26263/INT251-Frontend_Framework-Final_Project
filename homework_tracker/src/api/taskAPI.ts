import type { Subject, SubjectInput, Task, TaskInput } from "../types/task";
import { request } from "./client";

export function getTasks(signal?: AbortSignal) {
  return request<Task[]>("/tasks", { signal });
}

export function getTask(id: string, signal?: AbortSignal) {
  return request<Task>(`/tasks/${id}`, { signal });
}

export function createTask(task: TaskInput) {
  return request<Task>("/tasks", {
    method: "POST",
    body: JSON.stringify(task),
  });
}

export function patchTask(id: string, changes: Partial<TaskInput>) {
  return request<Task>(`/tasks/${id}`, {
    method: "PATCH",
    body: JSON.stringify(changes),
  });
}

export function setTaskSubmitted(id: string, submitted: boolean) {
  return patchTask(id, { submitted });
}

export function deleteTask(id: string) {
  return request<Task>(`/tasks/${id}`, { method: "DELETE" });
}

export function getSubjects(signal?: AbortSignal) {
  return request<Subject[]>("/subjects", { signal });
}

export function createSubject(subject: SubjectInput) {
  return request<Subject>("/subjects", {
    method: "POST",
    body: JSON.stringify(subject),
  });
}
