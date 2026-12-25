
import "../styles/Desafios.css";

const desafiosSemana = [
  {
    id: 1,
    titulo: "Explorador de gêneros",
    descricao: "Adicione aos favoritos animes de três gêneros diferentes.",
    recompensa: 50,
    progresso: "2 de 3 gêneros",
    status: "Em andamento",
    icone: "🧭",
  },
];

const proximosDesafios = [
  {
    semana: "SEMANA 02",
    titulo: "Olho crítico",
    descricao: "Avalie três animes diferentes.",
    recompensa: 60,
    icone: "⭐",
  },
  {
    semana: "SEMANA 03",
    titulo: "Voz da comunidade",
    descricao: "Participe de discussões em animes diferentes.",
    recompensa: 40,
    icone: "💬",
  },
  {
    semana: "SEMANA 04",
    titulo: "Caçador de raridades",
    descricao: "Descubra e favorite animes pouco conhecidos.",
    recompensa: 80,
    icone: "💎",
  },
];

function Desafios() {
  return (
    <main className="desafios-page">

      {/* CABEÇALHO */}
      <section className="desafios-heading">
        <span>COMUNIDADE ANIMEZ</span>
        <h1>Desafios</h1>
        <p>
          Complete missões, conquiste recompensas
          e suba no ranking da temporada.
        </p>
      </section>

      {/* TEMPORADA */}
      <section className="desafios-season">
        <div>
          <span>TEMPORADA ATUAL</span>
          <h2>Temporada de Inverno 2027</h2>
          <p>Participe dos desafios e acumule pontos!</p>
        </div>

        <div className="season-countdown">
          <span>ENCERRAMENTO</span>
          <strong>Em breve</strong>
        </div>
      </section>

      {/* DESAFIO ATUAL */}
      <section className="desafios-section">
        <div className="desafios-section-title">
          <div>
            <span>MISSÃO ATUAL</span>
            <h2>Desafio da semana</h2>
          </div>
          <span className="challenge-status">
            Disponível
          </span>
        </div>

        {desafiosSemana.map((desafio) => (
          <div className="challenge-current" key={desafio.id}>
            <div className="challenge-icon">
              {desafio.icone}
            </div>

            <div className="challenge-info">
              <h3>{desafio.titulo}</h3>
              <p>{desafio.descricao}</p>

              <div className="challenge-progress">
                <div className="challenge-progress-text">
                  <span>Seu progresso</span>
                  <strong>{desafio.progresso}</strong>
                </div>

                <div className="challenge-progress-bar">
                  <div style={{ width: "66%" }} />
                </div>
              </div>
            </div>

            <div className="challenge-reward">
              <span>RECOMPENSA</span>
              <strong>+{desafio.recompensa}</strong>
              <small>pontos</small>
            </div>
          </div>
        ))}
      </section>

      {/* PRÓXIMOS DESAFIOS */}
      <section className="desafios-section">
        <div className="desafios-section-title">
          <div>
            <span>AGENDA</span>
            <h2>Próximos desafios</h2>
          </div>
        </div>

        <div className="upcoming-challenges">
          {proximosDesafios.map((desafio) => (
            <div className="upcoming-card" key={desafio.semana}>
              <div className="upcoming-card-top">
                <span>{desafio.semana}</span>
                <div>{desafio.icone}</div>
              </div>

              <h3>{desafio.titulo}</h3>
              <p>{desafio.descricao}</p>

              <div className="upcoming-reward">
                <span>Recompensa</span>
                <strong>+{desafio.recompensa} pts</strong>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CONQUISTA ESPECIAL */}
      <section className="special-challenge">
        <div className="special-icon">🏆</div>

        <div className="special-info">
          <span>CONQUISTA DA TEMPORADA</span>
          <h2>Persistência de Ouro</h2>
          <p>
            Complete 8 desafios semanais durante a
            temporada e desbloqueie uma medalha exclusiva.
          </p>
        </div>

        <div className="special-reward">
          <span>RECOMPENSA</span>
          <strong>Medalha Épica</strong>
        </div>
      </section>

      <p className="challenges-note">
        Os desafios e recompensas exibidos são exemplos
        ilustrativos. As missões serão ativadas após a
        implementação do sistema no backend.
      </p>

    </main>
  );
}

export default Desafios;
