
import { useRef } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faChevronLeft,
  faChevronRight
} from "@fortawesome/free-solid-svg-icons";

import AnimeCard from "./AnimeCard";

function AnimeCarousel({ animes }) {
  const carouselRef = useRef(null);

function scrollCarousel(direction) {
  const carousel = carouselRef.current;

  if (carousel) {
    carousel.scrollBy({
      left: direction * carousel.clientWidth * 0.8,
      behavior: "smooth"
    });
  }
}

  return (
    <div className="carousel-container">

      <button
        className="carousel-arrow carousel-left"
        onClick={() => scrollCarousel(-1)}
        aria-label="Animes anteriores"
      >
        <FontAwesomeIcon icon={faChevronLeft} />
      </button>

      <div className="anime-carousel" ref={carouselRef}>
        {animes.map((anime) => (
          <div className="carousel-item" key={anime.id}>
            <AnimeCard anime={anime} />
          </div>
        ))}
      </div>

      <button
        className="carousel-arrow carousel-right"
        onClick={() => scrollCarousel(1)}
        aria-label="Próximos animes"
      >
        <FontAwesomeIcon icon={faChevronRight} />
      </button>

    </div>
  );
}

export default AnimeCarousel;
