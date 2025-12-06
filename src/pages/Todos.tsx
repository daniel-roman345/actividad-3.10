import { useEffect, useState } from "react";
import { api } from "../services/api";
import type { Todo } from "../types/todo";
import TodoItem from "../components/TodoItem";
import Loading from "../components/Loading";
import TodoForm from "../components/TodoForm";

export default function Todos() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  async function loadTodos() {
    setLoading(true);
    setError("");
    try {
      const res = await api.get<Todo[]>("/todos");
      setTodos(res.data);
    } catch (err) {
  console.error("Error cargando todos:", err);
}

  }

  useEffect(() => {
  async function fetchTodos() {
    try {
      const res = await api.get<Todo[]>("/todos");
      setTodos(res.data);
    } catch (error) {
      console.error("Error al cargar TODOS:", error);
    }
  }

  fetchTodos();
}, []);


  async function handleToggle(id: number, completed: boolean) {
    try {
      await api.patch(`/todos/${id}`, { completed: !completed });
      setTodos((prev) => prev.map((t) => (t.id === id ? { ...t, completed: !completed } : t)));
    } catch {
      alert("Error al actualizar la tarea");
    }
  }

  async function handleDelete(id: number) {
    if (!confirm("Eliminar este todo?")) return;
    try {
      await api.delete(`/todos/${id}`);
      setTodos((prev) => prev.filter((t) => t.id !== id));
    } catch {
      alert("Error al eliminar");
    }
  }

  return (
    <section>
      <h1>Mis Todos</h1>
      <TodoForm onAdded={loadTodos} />

      {loading && <Loading />}

      {error && <div className="error">{error}</div>}

      {!loading && todos.length === 0 && <p>No hay tareas. Agrega la primera.</p>}

      <ul>
        {todos.map((todo) => (
          <TodoItem key={todo.id} todo={todo} onToggle={handleToggle} onDelete={handleDelete} />
        ))}
      </ul>
    </section>
  );
}
