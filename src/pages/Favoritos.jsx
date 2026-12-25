
import "../styles/Favoritos.css";

function Favoritos() {
  return (
    <main className="home">

      <section className="favorites-header">
        <span>MINHA COLEÇÃO</span>

        <h1>Meus Favoritos</h1>

        <p>
          Seus animes favoritos reunidos em um só lugar.
        </p>
      </section>

      <section className="favorites-content">

        <div className="favorites-grid">
          
<div className="favorites-empty">
  <div className="favorites-empty-icon">
    <i className="fa-regular fa-heart"></i>
  </div>

  <h2>Nenhum favorito por enquanto</h2>

  <p>
    Você ainda não adicionou nenhum anime aos seus favoritos.
    Explore nosso catálogo e encontre seus próximos favoritos!
  </p>

  <a href="/animes" className="favorites-button">
    Explorar animes
  </a>
</div>

        </div>

      </section>

    </main>
  );
}

export default Favoritos;
