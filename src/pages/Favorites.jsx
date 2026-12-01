import { useMemo } from "react";
import { Link } from "react-router-dom";
import { useFavorites } from "../context/FavoritesContext";
import CharacterGrid from "../components/CharacterGrid";
import { Empty } from "../components/Status";

export default function Favorites() {
  const { favorites, toggleFavorite } = useFavorites();
  const favoriteIds = useMemo(() => new Set(favorites.map((f) => f.id)), [favorites]);

  return (
    <>
      <h1>Tus personajes favoritos</h1>
      {favorites.length === 0 ? (
        <Empty>Aún no has guardado ninguno. <Link to="/">Explora personajes</Link></Empty>
      ) : (
        <CharacterGrid characters={favorites} favoriteIds={favoriteIds} onToggle={toggleFavorite} />
      )}
    </>
  );
}
