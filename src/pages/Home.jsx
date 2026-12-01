import { useCallback, useMemo, useState } from "react";
import useFetch from "../hooks/useFetch";
import useDebounce from "../hooks/useDebounce";
import { urls } from "../services/api";
import { useFavorites } from "../context/FavoritesContext";
import SearchInput from "../components/SearchInput";
import CharacterGrid from "../components/CharacterGrid";
import Pagination from "../components/Pagination";
import { Loader, ErrorMessage, Empty } from "../components/Status";

const PAGE_SIZE = 24;
const normalize = (c) => ({ id: c._id, name: c.name, imageUrl: c.imageUrl });

export default function Home() {
  const [input, setInput] = useState("");
  const [page, setPage] = useState(1);
  const { favorites, toggleFavorite } = useFavorites();

  const search = useDebounce(input.trim(), 300);
  const { data, loading, error } = useFetch(urls.characters({ name: search, page, pageSize: PAGE_SIZE }));

  const characters = useMemo(() => {
    if (!Array.isArray(data?.data)) return [];
    const term = search.toLowerCase();
    return data.data
      .map(normalize)
      .sort((a, b) => {
        const aStarts = a.name.toLowerCase().startsWith(term);
        const bStarts = b.name.toLowerCase().startsWith(term);
        return aStarts === bStarts ? a.name.localeCompare(b.name) : aStarts ? -1 : 1;
      });
  }, [data, search]);

  const totalPages = data?.info?.totalPages ?? 1;
  const favoriteIds = useMemo(() => new Set(favorites.map((f) => f.id)), [favorites]);

  const handleInput = useCallback((value) => {
    setInput(value);
    setPage(1);
  }, []);

  const handlePage = useCallback((p) => {
    setPage(p);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  return (
    <>
      <section className="hero">
        <h1>Encuentra a tu personaje Disney</h1>
        <SearchInput value={input} onChange={handleInput} placeholder="Escribe un nombre o una letra…" />
      </section>

      {error && <ErrorMessage message={error} />}
      {loading && characters.length === 0 && <Loader />}
      {!loading && !error && characters.length === 0 && <Empty>No hay personajes que coincidan con “{search}”.</Empty>}
      {!error && characters.length > 0 && (
        <div className={loading ? "is-loading" : ""}>
          <CharacterGrid characters={characters} favoriteIds={favoriteIds} onToggle={toggleFavorite} />
          <Pagination page={page} totalPages={totalPages} onChange={handlePage} />
        </div>
      )}
    </>
  );
}
