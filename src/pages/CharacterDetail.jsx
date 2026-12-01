import { Link, useParams } from "react-router-dom";
import useFetch from "../hooks/useFetch";
import { urls } from "../services/api";
import { useFavorites } from "../context/FavoritesContext";
import InfoList from "../components/InfoList";
import { Loader, ErrorMessage, Empty } from "../components/Status";

export default function CharacterDetail() {
  const { id } = useParams();
  const { data, loading, error } = useFetch(urls.character(id));
  const { favorites, toggleFavorite } = useFavorites();
  const c = data?.data;

  if (loading) return <Loader />;
  if (error) return <ErrorMessage message={error} />;
  if (!c) return <Empty>Personaje no encontrado. <Link to="/">Volver</Link></Empty>;

  const character = { id: c._id, name: c.name, imageUrl: c.imageUrl };
  const isFav = favorites.some((f) => f.id === character.id);

  return (
    <article className="detail">
      <Link to="/" className="back">Volver a personajes</Link>
      <div className="detail__top">
        {c.imageUrl && <img src={c.imageUrl} alt={c.name} />}
        <div>
          <h1>{c.name}</h1>
          <button className={`fav ${isFav ? "fav--on" : ""}`} aria-pressed={isFav} onClick={() => toggleFavorite(character)}>
            {isFav ? "Quitar de favoritos" : "Guardar en favoritos"}
          </button>
          <div className="info-grid">
            <InfoList title="Películas" items={c.films} />
            <InfoList title="Cortometrajes" items={c.shortFilms} />
            <InfoList title="Series de TV" items={c.tvShows} />
            <InfoList title="Videojuegos" items={c.videoGames} />
            <InfoList title="Atracciones" items={c.parkAttractions} />
            <InfoList title="Aliados" items={c.allies} />
            <InfoList title="Enemigos" items={c.enemies} />
          </div>
          {c.sourceUrl && <p><a href={c.sourceUrl} target="_blank" rel="noreferrer">Ver en Disney Wiki</a></p>}
        </div>
      </div>
    </article>
  );
}
