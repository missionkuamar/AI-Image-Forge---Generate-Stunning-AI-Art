// src/components/MovieCard.jsx
import React, { useState } from 'react';

const MovieCard = ({ movie, onClick }) => {
  const [isHovered, setIsHovered] = useState(false);
  const [imgError, setImgError] = useState(false);

  const fallbackImage = "https://picsum.photos/id/100/300/450";

  const handleClick = () => {
    if (onClick) {
      onClick(movie);
    }
  };

  return (
    <div 
      className="relative flex-shrink-0 w-[140px] sm:w-[160px] md:w-[180px] lg:w-[200px] transition-all duration-300 cursor-pointer"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={handleClick}
    >
      <div className={`relative overflow-hidden rounded-md transition-all duration-300 ${
        isHovered ? 'scale-105 shadow-2xl z-20' : ''
      }`}>
        <img 
          src={imgError ? fallbackImage : movie.img} 
          alt={movie.title}
          className="w-full h-[210px] sm:h-[240px] md:h-[270px] lg:h-[300px] object-cover rounded-md"
          onError={() => setImgError(true)}
          loading="lazy"
        />
        
        {/* Rating Badge */}
        {movie.rating && (
          <div className="absolute top-2 right-2 bg-black/70 text-yellow-400 text-xs font-bold px-2 py-1 rounded">
            ★ {movie.rating}
          </div>
        )}
        
        {isHovered && (
          <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/60 to-transparent flex flex-col justify-end p-2 sm:p-3">
            <h3 className="text-white font-bold text-xs sm:text-sm md:text-base line-clamp-1">{movie.title}</h3>
            <div className="flex flex-wrap gap-1 sm:gap-2 mt-1 text-[10px] sm:text-xs text-gray-300">
              <span>{movie.year}</span>
              <span>{movie.maturity}</span>
              <span>{movie.duration}</span>
            </div>
            <div className="flex gap-1 sm:gap-2 mt-2 sm:mt-3">
              <button 
                className="bg-white rounded-full w-6 h-6 sm:w-8 sm:h-8 flex items-center justify-center hover:bg-white/80 transition"
                onClick={(e) => {
                  e.stopPropagation();
                  onClick(movie);
                }}
              >
                <i className="fa-solid fa-play text-black text-[10px] sm:text-xs"></i>
              </button>
              <button 
                className="bg-gray-600/70 rounded-full w-6 h-6 sm:w-8 sm:h-8 flex items-center justify-center hover:bg-gray-600 transition"
                onClick={(e) => e.stopPropagation()}
              >
                <i className="fa-solid fa-plus text-white text-[10px] sm:text-xs"></i>
              </button>
              <button 
                className="bg-gray-600/70 rounded-full w-6 h-6 sm:w-8 sm:h-8 flex items-center justify-center hover:bg-gray-600 transition"
                onClick={(e) => e.stopPropagation()}
              >
                <i className="fa-regular fa-thumbs-up text-white text-[10px] sm:text-xs"></i>
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default MovieCard;