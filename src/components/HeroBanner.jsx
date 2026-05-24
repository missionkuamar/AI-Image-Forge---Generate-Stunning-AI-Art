// src/components/HeroBanner.jsx
import React from 'react';

const HeroBanner = ({ movie }) => {
  return (
    <div className="relative w-full h-[70vh] sm:h-[80vh] md:h-[85vh] lg:h-[90vh] overflow-hidden">
      <div className="absolute inset-0">
        <img 
          src={movie.bgPoster} 
          alt={movie.title}
          className="w-full h-full object-cover"
          onError={(e) => {
            e.target.src = "https://picsum.photos/id/20/1920/1080";
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/60 to-transparent"></div>
        <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-transparent to-transparent"></div>
      </div>
      
      <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-8 md:p-12 lg:p-20">
        <div className="max-w-2xl mx-auto sm:mx-0">
          <h1 className="text-3xl sm:text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-2 sm:mb-4 drop-shadow-lg">
            {movie.title}
          </h1>
          <div className="flex flex-wrap gap-2 sm:gap-3 text-xs sm:text-sm md:text-base">
            <span className="text-green-500 font-semibold">{movie.rating}</span>
            <span>{movie.year}</span>
            <span className="border border-gray-400 px-1 text-xs">{movie.maturity}</span>
            <span>{movie.duration}</span>
          </div>
          <p className="text-sm sm:text-base md:text-lg text-gray-200 mt-3 sm:mt-4 line-clamp-3 max-w-lg">
            {movie.description}
          </p>
          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 mt-4 sm:mt-6">
            <button className="bg-white text-black px-6 sm:px-8 py-2 sm:py-3 rounded-md font-semibold flex items-center justify-center gap-2 hover:bg-white/80 transition">
              <i className="fa-solid fa-play"></i> Play
            </button>
            <button className="bg-gray-600/70 text-white px-6 sm:px-8 py-2 sm:py-3 rounded-md font-semibold flex items-center justify-center gap-2 hover:bg-gray-600/50 transition">
              <i className="fa-solid fa-circle-info"></i> More Info
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HeroBanner;