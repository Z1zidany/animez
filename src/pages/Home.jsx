
import AnimeCarousel from "../components/AnimeCarousel";

const animes = [
  {
    id: 1,
    title: "Naruto",
    genre: "Ação / Aventura",
    rating: 9.9,
    votes: 150,
    addedAt: "2026-12-10",
    image: "https://placehold.co/300x420?text=Naruto"
  },
  {
    id: 2,
    title: "One Piece",
    genre: "Aventura / Fantasia",
    rating: 9.5,
    votes: 230,
    addedAt: "2026-12-15",
    image: "https://placehold.co/300x420?text=One+Piece"
  },
  {
    id: 3,
    title: "Attack on Titan",
    genre: "Ação / Drama",
    rating: 9.4,
    votes: 180,
    addedAt: "2026-12-18",
    image: "https://placehold.co/300x420?text=Attack+on+Titan"
  }
];

const destaques = [
  {
    id: 2,
    title: "One Piece",
    genre: "Aventura / Fantasia",
    rating: 9.5,
    image: "https://placehold.co/300x420?text=One+Piece"
  },
  {
    id: 3,
    title: "Attack on Titan",
    genre: "Ação / Drama",
    rating: 9.4,
    image: "https://placehold.co/300x420?text=Attack+on+Titan"
  }
];

// Encontra o anime com a maior nota
const topAnime = [...animes]
  .filter((anime) => anime.votes >= 10)
  .sort((a, b) => b.rating - a.rating)[0];

// Animes adicionados recentemente
const adicionadosRecentemente = [...animes]
  .sort((a, b) => new Date(b.addedAt) - new Date(a.addedAt))
  .slice(0, 4);

// Animes mais populares
const maisPopulares = [...animes]
  .sort((a, b) => b.votes - a.votes)
  .slice(0, 4);

function Home() {
  return (
    <main className="home">

      {/* BANNER TOP 1 */}

      <section
        className="hero-banner"
        style={{
          backgroundImage: topAnime
            ? `linear-gradient(90deg, rgba(10,10,10,0.98), rgba(10,10,10,0.65), rgba(10,10,10,0.25)), url(${topAnime.image})`
            : "linear-gradient(135deg, #292016, #111111)"
        }}
      >

        {topAnime && (
          <>
            {/* SELO DE PRIMEIRO LUGAR */}

            <div className="top1-seal">
              <span>1º</span>
              <small>LUGAR</small>
            </div>

            {/* INFORMAÇÕES DO ANIME */}

            <div className="hero-content">

              <span className="hero-label">
                🏆 TOP 1 DO ANIMEZ
              </span>

              <h1>{topAnime.title}</h1>

              <p>{topAnime.genre}</p>

              <div className="hero-rating">
                ⭐ {topAnime.rating.toFixed(1)} / 10
                <span>
                  {topAnime.votes} avaliações
                </span>
              </div>

              <a href="#animes" className="hero-button">
                Explorar animes
              </a>

            </div>
          </>
        )}

      </section>

      
{/* DESTAQUES DA SEMANA */}

<section className="anime-section">

  <div className="section-header">
    <h2>Destaques da Semana</h2>
    <a href="/animes" className="see-all">Ver todos →</a>
  </div>

  <AnimeCarousel animes={destaques} />

</section>

{/* ADICIONADOS RECENTEMENTE */}

<section className="anime-section">

  <div className="section-header">
    <h2>Adicionados Recentemente</h2>
    <a href="/animes" className="see-all">Ver todos →</a>
  </div>

  <AnimeCarousel animes={adicionadosRecentemente} />

</section>

{/* MAIS POPULARES */}

<section className="anime-section">

  <div className="section-header">
    <h2>Mais Populares</h2>
    <a href="/animes" className="see-all">Ver todos →</a>
  </div>

  <AnimeCarousel animes={maisPopulares} />

</section>

    </main>
  );
}

export default Home;
