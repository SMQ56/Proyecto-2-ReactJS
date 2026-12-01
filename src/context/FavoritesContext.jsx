import { createContext, useCallback, useContext, useMemo } from "react";
import useLocalStorage from "../hooks/useLocalStorage";

const FavoritesContext = createContext(null);

export function FavoritesProvider({ children }) {
  const [favorites, setFavorites] = useLocalStorage("disneydex:favorites", []);

  // useCallback: la función mantiene identidad estable y no rompe React.memo
  const toggleFavorite = useCallback(
    (character) => {
      setFavorites((prev) =>
        prev.some((c) => c.id === character.id)
          ? prev.filter((c) => c.id !== character.id)
          : [...prev, character]
      );
    },
    [setFavorites]
  );

  const value = useMemo(() => ({ favorites, toggleFavorite }), [favorites, toggleFavorite]);

  return <FavoritesContext.Provider value={value}>{children}</FavoritesContext.Provider>;
}

export function useFavorites() {
  const ctx = useContext(FavoritesContext);
  if (!ctx) throw new Error("useFavorites debe usarse dentro de FavoritesProvider");
  return ctx;
}
