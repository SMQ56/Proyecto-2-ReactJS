import { useState } from "react";
import { NavLink, Outlet } from "react-router-dom";
import { useFavorites } from "../context/FavoritesContext";

export default function Layout() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { favorites } = useFavorites();
  const close = () => setMenuOpen(false);

  return (
    <>
      <header className="header">
        <NavLink to="/" className="brand" onClick={close}>Disney Dex</NavLink>
        <button
          className="menu-btn"
          aria-expanded={menuOpen}
          aria-controls="main-nav"
          onClick={() => setMenuOpen((o) => !o)}
        >
          {menuOpen ? "Cerrar" : "Menú"}
        </button>
        <nav id="main-nav" className={`nav ${menuOpen ? "nav--open" : ""}`}>
          <NavLink to="/" end onClick={close}>Personajes</NavLink>
          <NavLink to="/favoritos" onClick={close}>
            Favoritos{favorites.length > 0 && <span className="badge">{favorites.length}</span>}
          </NavLink>
          <NavLink to="/contacto" onClick={close}>Sugerir personaje</NavLink>
        </nav>
      </header>
      <main className="main">
        <Outlet />
      </main>
      <footer className="footer">Datos de disneyapi.dev · Disney y sus personajes son marcas de The Walt Disney Company · Proyecto 2 React</footer>
    </>
  );
}
