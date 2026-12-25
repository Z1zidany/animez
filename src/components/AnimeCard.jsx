
function AnimeCard({ anime }) {
  return (
    <div className="anime-card">

      <img src={anime.image} alt={anime.title} />

      <div className="anime-info">

        <h3>{anime.title}</h3>

        <p>{anime.genre}</p>

        <div className="anime-meta">

          {anime.year && (
            <span>{anime.year}</span>
          )}

          {anime.episodes && (
            <span>{anime.episodes} episódios</span>
          )}

        </div>

        <span className="anime-rating">
          ⭐ {Number(anime.rating).toFixed(1)}
        </span>

      </div>

    </div>
  );
}

export default AnimeCard;
