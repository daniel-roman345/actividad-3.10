import { useState } from "react";
import { api } from "../services/api";

interface Form {
  nombre: string;
  email: string;
  edad?: number | "";
}

export default function Registro() {
  const [form, setForm] = useState<Form>({ nombre: "", email: "", edad: "" });
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validate = (values: Form) => {
    const e: Record<string, string> = {};
    if (!values.nombre.trim()) e.nombre = "Nombre es obligatorio";
    if (!values.email) e.email = "Email obligatorio";
    else if (!/^\S+@\S+\.\S+$/.test(values.email)) e.email = "Email inválido";
    if (values.edad !== "" && (Number(values.edad) < 0 || Number(values.edad) > 120))
      e.edad = "Edad debe estar entre 0 y 120";
    return e;
  };

  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: name === "edad" ? (value === "" ? "" : Number(value)) : value }));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const v = validate(form);
    setErrors(v);
    if (Object.keys(v).length) return;
    setLoading(true);
    try {
      await api.post("/usuarios", form);
      setMessage("Registro exitoso");
      setForm({ nombre: "", email: "", edad: "" });
    } catch {
      setMessage("Error al registrar");
    } finally {
      setLoading(false);
    }
  }

  return (
    <section>
      <h1>Registro</h1>
      {message && <div className="message">{message}</div>}
      <form onSubmit={handleSubmit} noValidate>
        <label>
          Nombre
          <input name="nombre" value={form.nombre} onChange={handleChange} />
          {errors.nombre && <div className="form-error">{errors.nombre}</div>}
        </label>

        <label>
          Email
          <input name="email" value={form.email} onChange={handleChange} />
          {errors.email && <div className="form-error">{errors.email}</div>}
        </label>

        <label>
          Edad
          <input name="edad" type="number" value={String(form.edad)} onChange={handleChange} />
          {errors.edad && <div className="form-error">{errors.edad}</div>}
        </label>

        <div className="form-actions">
          <button type="submit" disabled={loading}>
            {loading ? "Enviando..." : "Registrar"}
          </button>
        </div>
      </form>
    </section>
  );
}
