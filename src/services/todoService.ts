// src/services/todoService.ts
import { api } from "./api";
import type { Todo } from "../types/todo";

export async function toggleTodoCompleted(id: number, completed: boolean): Promise<Todo> {
  const res = await api.patch<Todo>(`/todos/${id}`, { completed: !completed });
  return res.data;
}
