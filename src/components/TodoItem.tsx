// src/components/TodoItem.tsx
import type { Todo } from "../types/todo";

interface Props {
  todo: Todo;
  onToggle: (id: number, completed: boolean) => void;
  onDelete: (id: number) => void;
  loading?: boolean; // opcional: si el toggle está en progreso
}

export default function TodoItem({ todo, onToggle, onDelete, loading }: Props) {
  return (
    <li className="todo-item" aria-live="polite">
      <label style={{ display: "flex", alignItems: "center", gap: 8 }}>
        <input
          type="checkbox"
          checked={todo.completed}
          onChange={() => onToggle(todo.id, todo.completed)}
          disabled={loading}
          aria-checked={todo.completed}
        />
        <span style={{ textDecoration: todo.completed ? "line-through" : "none" }}>
          {todo.title}
        </span>
      </label>
      <div>
        <button onClick={() => onDelete(todo.id)} disabled={loading}>Eliminar</button>
      </div>
    </li>
  );
}
