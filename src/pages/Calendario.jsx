
import "../styles/Calendario.css";

function Calendario() {
  return (
    <main className="home">

      <section className="calendar-header">
        <span>ACOMPANHE OS LANÇAMENTOS</span>

        <h1>Calendário de Animes</h1>

        <p>
          Fique por dentro dos próximos lançamentos
          e acompanhe a programação dos seus animes favoritos.
        </p>
      </section>

      <section className="calendar-content">

        <div className="calendar-week">
          <h2>Programação semanal</h2>

          
<div className="calendar-days">
  <div className="calendar-day">
    <span>SEG</span>
    <h3>Segunda</h3>
  </div>

  <div className="calendar-day">
    <span>TER</span>
    <h3>Terça</h3>
  </div>

  <div className="calendar-day">
    <span>QUA</span>
    <h3>Quarta</h3>
  </div>

  <div className="calendar-day">
    <span>QUI</span>
    <h3>Quinta</h3>
  </div>

  <div className="calendar-day">
    <span>SEX</span>
    <h3>Sexta</h3>
  </div>

  <div className="calendar-day">
    <span>SÁB</span>
    <h3>Sábado</h3>
  </div>

  <div className="calendar-day">
    <span>DOM</span>
    <h3>Domingo</h3>
  </div>
</div>

        </div>

        <div className="calendar-releases">
          {/* Os lançamentos dos animes entrarão aqui */}
        </div>

      </section>

    </main>
  );
}

export default Calendario;
