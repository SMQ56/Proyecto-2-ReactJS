import { memo } from "react";
import CharacterCard from "./CharacterCard";

function CharacterGrid({ characters, favoriteIds, onToggle }) {
  return (
    <section className="grid">
      {characters.map((c) => (
        <CharacterCard key={c.id} character={c} isFavorite={favoriteIds.has(c.id)} onToggle={onToggle} />
      ))}
    </section>
  );
}

export default memo(CharacterGrid);
