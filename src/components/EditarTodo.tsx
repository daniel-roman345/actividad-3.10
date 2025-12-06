
interface EditarTodoProps {
  id: number;
  textoActual: string;
  onClose: () => void;
  onSave?: (id: number, nuevoTexto: string) => void; // aún sin implementar
}

export default function EditarTodo({ id, textoActual, onClose }: EditarTodoProps) {
  return (
    <div style={{ padding: 20, background: "#eee", borderRadius: 8 }}>
      <h2>Editar TODO (placeholder)</h2>

      <p>
        Aquí irá el formulario real para editar el TODO con id <strong>{id}</strong>.
      </p>

      <p>Texto actual: {textoActual}</p>

      <button onClick={onClose}>Cerrar (sin editar todavía)</button>
    </div>
  );
}
