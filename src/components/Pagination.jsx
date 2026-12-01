import { memo } from "react";

function Pagination({ page, totalPages, onChange }) {
  if (totalPages <= 1) return null;
  return (
    <nav className="pagination" aria-label="Paginación">
      <button onClick={() => onChange(page - 1)} disabled={page <= 1}>Anterior</button>
      <span>Página {page} de {totalPages}</span>
      <button onClick={() => onChange(page + 1)} disabled={page >= totalPages}>Siguiente</button>
    </nav>
  );
}

export default memo(Pagination);
