
import { useState } from "react";
import { Link, NavLink } from "react-router-dom";

import "../styles/Header.css";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

import {
  faMagnifyingGlass,
  faUser,
  faCalendarDays,
  faBars,
  faXmark,
  faHeart,
  faGear,
  faRightToBracket
} from "@fortawesome/free-solid-svg-icons";

function Header() {
const [menuAberto, setMenuAberto] = useState(false);
const [menuUsuarioAberto, setMenuUsuarioAberto] = useState(false);

  function alternarMenu() {
    setMenuAberto(!menuAberto);
  }

  function fecharMenu() {
    setMenuAberto(false);
  }

  return (
    <header className="header">

      <Link to="/" className="header-logo" onClick={fecharMenu}>
        ANIMEZ<span>.</span>
      </Link>

      
<nav className={`header-nav ${menuAberto ? "active" : ""}`}>
  <NavLink to="/" end onClick={fecharMenu}>
    Início
  </NavLink>

  <NavLink to="/animes" onClick={fecharMenu}>
    Animes
  </NavLink>

  <NavLink to="/top-20" onClick={fecharMenu}>
    Top 20
  </NavLink>

  <NavLink to="/favoritos" onClick={fecharMenu}>
    Favoritos
  </NavLink>

  <NavLink to="/desafios" onClick={fecharMenu}>
  Desafios
</NavLink>

  <NavLink to="/calendario" onClick={fecharMenu}>
    <FontAwesomeIcon icon={faCalendarDays} />
    Calendário
  </NavLink>
</nav>


      <div className="header-search">
        <FontAwesomeIcon icon={faMagnifyingGlass} />

        <input
          type="text"
          placeholder="Pesquisar animes..."
        />
      </div>

      <div className="header-actions">

        
<div className="user-menu-wrapper">

  <button
    className="user-menu-button"
    onClick={() => setMenuUsuarioAberto(!menuUsuarioAberto)}
    aria-label="Abrir menu do usuário"
    aria-expanded={menuUsuarioAberto}
  >
    <FontAwesomeIcon icon={faUser} />
  </button>

  {menuUsuarioAberto && (
    <div className="user-dropdown">

      <div className="user-dropdown-header">
        <strong>Minha conta</strong>
        <span>Bem-vindo ao Animez!</span>
      </div>

            <Link
  to="/perfil"
  onClick={() => setMenuUsuarioAberto(false)}
>
  <FontAwesomeIcon icon={faUser} />
  Meu perfil
</Link>

      <Link
        to="/favoritos"
        onClick={() => setMenuUsuarioAberto(false)}
      >
        <FontAwesomeIcon icon={faHeart} />
        Meus favoritos
      </Link>

      <div className="user-dropdown-option">
        <FontAwesomeIcon icon={faGear} />
        Configurações
        <span>Em breve</span>
      </div>

      <div className="user-dropdown-footer">
        <FontAwesomeIcon icon={faRightToBracket} />
        Entrar / Cadastrar
      </div>

    </div>
  )}

</div>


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
