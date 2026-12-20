
import { useState } from "react";

import "../styles/Header.css";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

import {
  faMagnifyingGlass,
  faUser,
  faCalendarDays,
  faBars,
  faXmark
} from "@fortawesome/free-solid-svg-icons";

function Header() {

  const [menuAberto, setMenuAberto] = useState(false);

  function alternarMenu() {
    setMenuAberto(!menuAberto);
  }

  return (
    <header className="header">

      <div className="header-logo">
        ANIMEZ<span>.</span>
      </div>

      <nav className={`header-nav ${menuAberto ? "active" : ""}`}>
        <a href="/" onClick={() => setMenuAberto(false)}>Início</a>
        <a href="/animes" onClick={() => setMenuAberto(false)}>Animes</a>
        <a href="/top-20" onClick={() => setMenuAberto(false)}>Top 20</a>
        <a href="/favoritos" onClick={() => setMenuAberto(false)}>Favoritos</a>

        <a href="/calendario" onClick={() => setMenuAberto(false)}>
          <FontAwesomeIcon icon={faCalendarDays} />
          Calendário
        </a>
      </nav>

      <div className="header-search">
        <FontAwesomeIcon icon={faMagnifyingGlass} />

        <input
          type="text"
          placeholder="Pesquisar animes..."
        />
      </div>

      <div className="header-actions">

        <button aria-label="Perfil">
          <FontAwesomeIcon icon={faUser} />
        </button>

        <button
          className="menu-mobile"
          onClick={alternarMenu}
          aria-label={menuAberto ? "Fechar menu" : "Abrir menu"}
          aria-expanded={menuAberto}
        >
          <FontAwesomeIcon icon={menuAberto ? faXmark : faBars} />
        </button>

      </div>

    </header>
  );
}

export default Header;
