// src/pages/Todos.tsx
import { useEffect, useState } from "react";
import { api } from "../services/api";
import { type Todo } from "../types/todo";
import TodoItem from "../components/TodoItem";
import TodoForm from "../components/TodoForm";
import Loading from "../components/Loading";

export default function Todos() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string>("");
  const [, setPendingToggleIds] = useState<number[]>([]); // ids en proceso

  useEffect(() => {
    loadTodos();
  }, []);

  async function loadTodos() {
    setLoading(true);
    setError("");
    try {
      const res = await api.get<Todo[]>("/todos");
      setTodos(res.data);
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    } catch (err) {
      setError("No se pudieron cargar las tareas.");
    } finally {
      setLoading(false);
    }
  }

  // Función para marcar completado/pendiente
  async function handleToggle(id: number, completed: boolean) {
    // Control de concurrencia: marcar este id como 'pending'
    setPendingToggleIds((s) => [...s, id]);

    // Opción A: Actualización optimista (UI inmediata)
    setTodos((prev) => prev.map(t => t.id === id ? { ...t, completed: !t.completed } : t));

    try {
      // Llamada al backend (usando servicio o directamente axios)
      // await toggleTodoCompleted(id, completed);
      await api.patch(`/todos/${id}`, { completed: !completed });

      // Si prefieres, podrías volver a recargar desde el servidor:
      // await loadTodos();
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    } catch (err) {
      // Si falla, revertimos el cambio optimista y notificamos al usuario
      setTodos((prev) => prev.map(t => t.id === id ? { ...t, completed } : t));
      alert("Error al actualizar la tarea. Intenta de nuevo.");
    } finally {
      // Quitar id de pending
      setPendingToggleIds((s) => s.filter(x => x !== id));
    }
  }

  async function handleDelete(id: number) {
    if (!confirm("¿Eliminar este todo?")) return;
    try {
      await api.delete(`/todos/${id}`);
      setTodos(prev => prev.filter(t => t.id !== id));
    } catch {
      alert("Error al eliminar");
    }
  }

  if (loading) return <Loading />;

  return (
    <section>
      <h1>Mis Todos</h1>

      <TodoForm onAdded={loadTodos} />

      {error && <div role="alert" className="error">{error}</div>}

      {todos.length === 0 ? (
        <p>No hay tareas. Agrega la primera.</p>
      ) : (
        <ul>
          {todos.map(todo => (
            <TodoItem
              key={todo.id}
              todo={todo}
              onToggle={handleToggle}
              onDelete={handleDelete}
            />
          ))}
        </ul>
      )}
    </section>
  );
}
