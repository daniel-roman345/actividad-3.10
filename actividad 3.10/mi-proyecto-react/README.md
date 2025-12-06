# Todo App (Vite + React + TypeScript)

## Descripción
Proyecto educativo que implementa una **Todo App** construida con **Vite + React + TypeScript**, que demuestra:
- Navegación con `react-router-dom` (/, /todos, /registro).
- Formularios controlados con validación avanzada.
- Consumo de API REST (json-server).
- CRUD completo: crear, listar, marcar completado/pendiente, eliminar.
- Estados de carga y manejo básico de errores.
- Estructura modular y buenas prácticas (Hooks, separación de responsabilidades).

## Requisitos
- Node.js (LTS)
- npm
- Git

## Estructura del proyecto
(Resumen; ver árbol completo en el documento de entrega)

/mi-proyecto-react
├─ src/
│ ├─ pages/
│ ├─ components/
│ ├─ services/
│ ├─ styles/
│ └─ main.tsx, App.tsx ...
├─ db.json
├─ package.json
├─ tsconfig.json
└─ README.md


## Instalación (local)
1. Clona el repositorio:
```bash
git clone https://github.com/daniel-roman345/actividad-3.10.git
cd todo-app
Instala dependencias:
npm install
Inicia la API (json-server):
npm run api
Inicia la aplicación (Vite):
npm run dev
React: http://localhost:5173
API (json-server): http://localhost:3000/todos
Scripts útiles
npm run dev — iniciar Vite (frontend)
npm run api — iniciar json-server (API REST)
npm run build — generar build de producción
Commits y versión entregada
La entrega incluye un historial de commits prolijo que evidencia el desarrollo incremental (ver COMMITS.md o historial en GitHub)
Evidencias solicitadas por la guía
Repositorio público: todo-app (nombre solicitado).
Capturas de pantalla (desktop + móvil).
Video explicativo mostrando: recorrido de la app, creación/eliminación/toggle de todos, explicación de código y lectura de commits en GitHub.
Consideraciones técnicas y buenas prácticas
Todos los efectos asíncronos están controlados con useEffect + try/catch.
Validaciones de formularios con mensajes amigables y manejo de estados loading y error.
Evitar mutaciones directas: se usa inmutabilidad al actualizar listas.
Autor
 Daniel salas roman — Entrega realizada como parte de la actividad GA1-220501096-03.
