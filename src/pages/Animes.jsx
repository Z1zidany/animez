
import AnimeCard from "../components/AnimeCard";
import "../styles/Animes.css";

const animes = [
  {
    id: 1,
    title: "Naruto",
    genre: "Ação / Aventura",
    year: 2002,
    episodes: 220,
    rating: 9.9,
    image: "https://placehold.co/300x420?text=Naruto"
  },
  {
    id: 2,
    title: "One Piece",
    genre: "Aventura / Fantasia",
    year: 1999,
    episodes: 1150,
    rating: 9.5,
    image: "https://placehold.co/300x420?text=One+Piece"
  },
  {
    id: 3,
    title: "Attack on Titan",
    genre: "Ação / Drama",
    year: 2013,
    episodes: 87,
    rating: 9.4,
    image: "https://placehold.co/300x420?text=Attack+on+Titan"
  },
  {
    id: 4,
    title: "Demon Slayer",
    genre: "Ação / Fantasia",
    year: 2019,
    episodes: 63,
    rating: 9.3,
    image: "https://placehold.co/300x420?text=Demon+Slayer"
  },
  {
    id: 5,
    title: "Jujutsu Kaisen",
    genre: "Ação / Sobrenatural",
    year: 2020,
    episodes: 47,
    rating: 9.2,
    image: "https://placehold.co/300x420?text=Jujutsu+Kaisen"
  },
  {
    id: 6,
    title: "Death Note",
    genre: "Suspense / Sobrenatural",
    year: 2006,
    episodes: 37,
    rating: 9.6,
    image: "https://placehold.co/300x420?text=Death+Note"
  }
];

function Animes() {
  return (
    <main className="home">

      <section className="catalog-header">
        <div>
          <span className="catalog-label">
            EXPLORE O UNIVERSO ANIMEZ
          </span>

          <h1>Catálogo de Animes</h1>

          <p>
            Descubra novos mundos, histórias e personagens.
            Encontre seu próximo anime favorito!
          </p>
        </div>
      </section>

      <section className="catalog-filters">
        <div className="catalog-search">
          <input
            type="text"
            placeholder="Pesquisar anime..."
          />
        </div>

        <div className="catalog-options">
          <select defaultValue="">
            <option value="" disabled>Todos os gêneros</option>
            <option value="acao">Ação</option>
            <option value="aventura">Aventura</option>
            <option value="comedia">Comédia</option>
            <option value="drama">Drama</option>
            <option value="fantasia">Fantasia</option>
            <option value="romance">Romance</option>
          </select>

          <select defaultValue="popularidade">
            <option value="popularidade">Mais populares</option>
            <option value="avaliacao">Melhor avaliados</option>
            <option value="recentes">Mais recentes</option>
          </select>
        </div>
      </section>

      <section className="anime-section">
        <div className="section-header">
          <h2>Todos os animes</h2>
        </div>

        <div className="catalog-grid">
          {animes.map((anime) => (
            <AnimeCard key={anime.id} anime={anime} />
          ))}
        </div>
      </section>

    </main>
  );
}

export default Animes;
