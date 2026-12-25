
import "../styles/Top20.css";

function Top20() {
  return (
    <main className="home">

      <section className="top20-header">
        <span>RANKING ANIMEZ</span>
        <h1>TOP 20 ANIMES</h1>
        <p>
          Confira os animes mais bem avaliados
          pela comunidade Animez.
        </p>
      </section>

      <section className="top20-podium">
        <h2>Os melhores do ranking</h2>

        <div className="podium-container">
          <div className="podium-card second">
            <span>2º LUGAR</span>
            <h3>Anime 2</h3>
          </div>

          <div className="podium-card first">
            <span>1º LUGAR</span>
            <h3>Anime 1</h3>
          </div>

          <div className="podium-card third">
            <span>3º LUGAR</span>
            <h3>Anime 3</h3>
          </div>
        </div>
      </section>

      <section className="top20-list">
        <h2>Ranking completo</h2>

       
<div className="top20-item">
  <span className="top20-position">04</span>

  <div className="top20-anime-image">
    Imagem
  </div>

  <div className="top20-anime-info">
    <h3>Nome do Anime</h3>
    <p>Ação / Aventura</p>
  </div>

  <div className="top20-anime-rating">
    ⭐ 9.5
  </div>
</div>

      </section>

    </main>
  );
}

export default Top20;
