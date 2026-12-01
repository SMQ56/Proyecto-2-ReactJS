export function Loader() {
  return <p className="status" role="status">Cargando…</p>;
}

export function ErrorMessage({ message }) {
  return <p className="status status--error" role="alert">No se pudo cargar: {message}. Inténtalo de nuevo.</p>;
}

export function Empty({ children }) {
  return <p className="status">{children}</p>;
}
