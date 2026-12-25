
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Header from "./components/Header";
import Home from "./pages/Home";
import Animes from "./pages/Animes";
import Top20 from "./pages/Top20";
import Favoritos from "./pages/Favoritos";

import "./styles/global.css";
import "./styles/Header.css";
import "./styles/AnimeCard.css";
import Calendario from "./pages/Calendario";
import AnimeDetalhes from "./pages/AnimeDetalhes";
import Perfil from "./pages/Perfil";
import Desafios from "./pages/Desafios";

function App() {
  return (
    <BrowserRouter>
      <Header />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/animes" element={<Animes />} />
        <Route path="/top-20" element={<Top20 />} />
        <Route path="/favoritos" element={<Favoritos />} />
        <Route path="/calendario" element={<Calendario />} />
        <Route path="/animes/:slug" element={<AnimeDetalhes />} />
        <Route path="/perfil" element={<Perfil />} />
        <Route path="/desafios" element={<Desafios />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
