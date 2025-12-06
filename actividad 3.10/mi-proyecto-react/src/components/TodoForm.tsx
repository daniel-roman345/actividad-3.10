import { useState } from "react";
import { api } from "../services/api";

interface Props {
  onAdded: () => void;
}

export default function TodoForm({ onAdded }: Props) {
  const [title, setTitle] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const validate = (value: string) => {
    if (!value.trim()) return "El título es obligatorio.";
    if (value.trim().length < 3) return "Debe tener al menos 3 caracteres.";
    if (value.trim().length > 120) return "Límite 120 caracteres.";
    return "";
  };

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const v = validate(title);
    if (v) {
      setError(v);
      return;
    }
    setError("");
    setLoading(true);

    try {
      await api.post("/todos", { title: title.trim(), completed: false });
      setTitle("");
      onAdded();
    } catch {
      setError("Error al crear tarea. Intenta de nuevo.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="todo-form" noValidate>
      <label>
        Nueva tarea
        <input
          type="text"
          value={title}
          onChange={(e) => {
            setTitle(e.target.value);
            if (error) {
              setError(validate(e.target.value));
            }
          }}
          placeholder="Escribe una tarea..."
          aria-invalid={!!error}
          aria-describedby="titleError"
        />
      </label>
      {error && (
        <div id="titleError" role="alert" className="form-error">
          {error}
        </div>
      )}
      <div className="form-actions">
        <button type="submit" disabled={loading}>
          {loading ? "Guardando..." : "Agregar"}
        </button>
      </div>
    </form>
  );
}
