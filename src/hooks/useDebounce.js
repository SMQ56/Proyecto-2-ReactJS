import { useEffect, useState } from "react";

// Devuelve `value` con retraso: evita lanzar una petición por cada tecla pulsada
export default function useDebounce(value, delay = 300) {
  const [debounced, setDebounced] = useState(value);

  useEffect(() => {
    const id = setTimeout(() => setDebounced(value), delay);
    return () => clearTimeout(id);
  }, [value, delay]);

  return debounced;
}
