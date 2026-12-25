
import "../styles/Perfil.css";

function Perfil() {
  return (
    <main className="perfil-page">

      {/* CABEÇALHO DO PERFIL */}
      <section className="perfil-header">

        <div className="perfil-avatar">
          A
        </div>

        <div className="perfil-info">
          <span className="perfil-label">PERFIL DO USUÁRIO</span>

          <h1>Meu Perfil</h1>

          <p>@animez_user</p>

          <span className="perfil-description">
            Apaixonado pelo universo dos animes!
          </span>
        </div>

        <button className="perfil-edit-button">
          Editar perfil
        </button>

      </section>

      {/* ESTATÍSTICAS */}
      <section className="perfil-stats">

        <div className="perfil-stat-card">
          <span>❤️</span>
          <strong>0</strong>
          <p>Favoritos</p>
        </div>

        <div className="perfil-stat-card">
          <span>⭐</span>
          <strong>0</strong>
          <p>Avaliações</p>
        </div>

        <div className="perfil-stat-card">
          <span>💬</span>
          <strong>0</strong>
          <p>Comentários</p>
        </div>

      </section>

      {/* CONTEÚDO DO PERFIL */}
      <section className="perfil-content">

        <div className="perfil-section">
          <h2>Meus favoritos</h2>
          <p>Os animes que você adicionar aos favoritos aparecerão aqui.</p>
        </div>

        <div className="perfil-section">
          <h2>Minhas avaliações</h2>
          <p>Suas avaliações e opiniões sobre os animes aparecerão aqui.</p>
        </div>

      </section>

    </main>
  );
}

export default Perfil;
