
import "../styles/AnimeDetalhes.css";

function AnimeDetalhes() {
  return (
    <main className="home">

      {/* APRESENTAÇÃO DO ANIME */}
      <section className="anime-detail-header">

        <div className="anime-detail-image">
          Imagem do anime
        </div>

        <div className="anime-detail-info">
          <span>DETALHES DO ANIME</span>

          <h1>Nome do Anime</h1>

          <p className="anime-detail-genre">
            Gênero do anime
          </p>

          <div className="anime-detail-rating">
            ⭐ 0.0
          </div>
        </div>

      </section>

      {/* SINOPSE */}
      <section className="anime-detail-synopsis">
        <h2>Sinopse</h2>
        <p>
          A sinopse do anime aparecerá aqui.
        </p>
      </section>

      {/* INFORMAÇÕES */}
      <section className="anime-detail-data">
        <h2>Informações</h2>

        
<div className="anime-detail-data-grid">

  <div className="anime-detail-data-item">
    <span>Ano de lançamento</span>
    <strong>2002</strong>
  </div>

  <div className="anime-detail-data-item">
    <span>Estúdio</span>
    <strong>Nome do estúdio</strong>
  </div>

  <div className="anime-detail-data-item">
    <span>Episódios</span>
    <strong>220</strong>
  </div>

  <div className="anime-detail-data-item">
    <span>Status</span>
    <strong>Concluído</strong>
  </div>

  <div className="anime-detail-data-item">
    <span>Temporada</span>
    <strong>Outono</strong>
  </div>

  <div className="anime-detail-data-item">
    <span>Tipo</span>
    <strong>TV</strong>
  </div>

</div>

      </section>

      {/* COMENTÁRIOS */}
      <section className="anime-detail-comments">
        <h2>Comentários</h2>
      </section>

    </main>
  );
}

export default AnimeDetalhes;
