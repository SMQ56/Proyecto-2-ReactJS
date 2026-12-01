import { memo } from "react";
import { Link } from "react-router-dom";

// memo + props estables: solo se re-renderiza la tarjeta cuyo `isFavorite` cambia
function CharacterCard({ character, isFavorite, onToggle }) {
  return (
    <article className="card">
      <Link to={`/personaje/${character.id}`} className="card__link">
        {character.imageUrl ? (
          <img src={character.imageUrl} alt={character.name} loading="lazy" />
        ) : (
          <div className="card__placeholder" aria-hidden="true">{character.name[0]}</div>
        )}
        <h3>{character.name}</h3>
      </Link>
      <button
        className={`fav ${isFavorite ? "fav--on" : ""}`}
        aria-pressed={isFavorite}
        onClick={() => onToggle(character)}
      >
        {isFavorite ? "Quitar de favoritos" : "Guardar"}
      </button>
    </article>
  );
}

export default memo(CharacterCard);
