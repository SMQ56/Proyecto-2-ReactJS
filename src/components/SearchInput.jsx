import { memo } from "react";

// Input controlado y reutilizable. Cada pulsación avisa al padre (como el evento "input")
function SearchInput({ value, onChange, placeholder }) {
  return (
    <div className="search">
      <label htmlFor="q" className="sr-only">Buscar personaje</label>
      <input
        id="q"
        type="search"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        autoComplete="off"
      />
    </div>
  );
}

export default memo(SearchInput);
