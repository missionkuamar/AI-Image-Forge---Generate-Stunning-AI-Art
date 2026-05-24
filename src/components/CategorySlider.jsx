// src/components/CategorySlider.jsx
import React, { useRef, useState } from 'react';
import MovieCard from './MovieCard';
import MovieModal from './MovieModal';

const CategorySlider = ({ title, movies }) => {
  const sliderRef = useRef(null);
  const [selectedMovie, setSelectedMovie] = useState(null);
  const [showLeftArrow, setShowLeftArrow] = useState(false);
  const [showRightArrow, setShowRightArrow] = useState(true);

  const scroll = (direction) => {
    if (sliderRef.current) {
      const scrollAmount = direction === 'left' ? -400 : 400;
      sliderRef.current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
      
      setTimeout(() => {
        const { scrollLeft, scrollWidth, clientWidth } = sliderRef.current;
        setShowLeftArrow(scrollLeft > 0);
        setShowRightArrow(scrollLeft + clientWidth < scrollWidth - 10);
      }, 100);
    }
  };

  const handleMovieClick = (movie) => {
    setSelectedMovie(movie);
  };

  const handleCloseModal = () => {
    setSelectedMovie(null);
  };

  // Add more details to each movie
  const enhancedMovies = movies.map(movie => ({
    ...movie,
    description: `${movie.title} is an amazing ${movie.genre} ${movie.duration.includes('Season') ? 'series' : 'movie'} that has captured hearts worldwide. With stunning visuals and gripping storytelling, this ${movie.year} release has become a fan favorite.`,
    director: movie.director || ["Christopher Nolan", "Steven Spielberg", "James Cameron"][movie.id % 3],
    cast: movie.cast || ["A-List Hollywood Stars", "International Cast", "Award-Winning Actors"][movie.id % 3]
  }));

  return (
    <div className="relative group px-4 md:px-12 mb-6 md:mb-8">
      <div className="flex justify-between items-center mb-3 md:mb-4">
        <h2 className="text-lg sm:text-xl md:text-2xl font-bold text-white hover:text-netflix-red transition cursor-pointer">
          {title}
        </h2>
        <button className="text-gray-400 text-xs sm:text-sm hover:text-white transition hidden sm:block">
          See All <i className="fa-solid fa-chevron-right ml-1"></i>
        </button>
      </div>
      
      <div className="relative">
        {showLeftArrow && (
          <button 
            onClick={() => scroll('left')}
            className="absolute left-0 top-1/2 -translate-y-1/2 z-10 bg-black/60 text-white p-2 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300 hover:bg-black/80 hover:scale-110"
          >
            <i className="fa-solid fa-chevron-left text-lg sm:text-xl"></i>
          </button>
        )}
        
        <div 
          ref={sliderRef}
          className="flex gap-2 sm:gap-3 overflow-x-auto scroll-smooth pb-4"
          style={{ scrollbarWidth: 'thin' }}
          onScroll={() => {
            if (sliderRef.current) {
              const { scrollLeft, scrollWidth, clientWidth } = sliderRef.current;
              setShowLeftArrow(scrollLeft > 0);
              setShowRightArrow(scrollLeft + clientWidth < scrollWidth - 10);
            }
          }}
        >
          {enhancedMovies.map((movie) => (
            <MovieCard key={movie.id} movie={movie} onClick={handleMovieClick} />
          ))}
        </div>
        
        {showRightArrow && (
          <button 
            onClick={() => scroll('right')}
            className="absolute right-0 top-1/2 -translate-y-1/2 z-10 bg-black/60 text-white p-2 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300 hover:bg-black/80 hover:scale-110"
          >
            <i className="fa-solid fa-chevron-right text-lg sm:text-xl"></i>
          </button>
        )}
      </div>

      {/* Movie Modal */}
      {selectedMovie && (
        <MovieModal movie={selectedMovie} onClose={handleCloseModal} />
      )}
    </div>
  );
};

export default CategorySlider;