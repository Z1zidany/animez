
function AnimeCard({ anime }) {
  return (
    <div className="anime-card">
      <img src={anime.image} alt={anime.title} />

      <div className="anime-info">
        <h3>{anime.title}</h3>
        <p>{anime.genre}</p>
        <span>⭐ {anime.rating}</span>
      </div>
    </div>
  );
}

export default AnimeCard;
