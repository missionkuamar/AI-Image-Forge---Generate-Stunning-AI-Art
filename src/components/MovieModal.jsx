// src/components/MovieModal.jsx
import React, { useEffect } from 'react';

const MovieModal = ({ movie, onClose }) => {
  useEffect(() => {
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = 'auto';
    };
  }, []);

  if (!movie) return null;

  return (
   <div className="fixed inset-0 z-50 bg-black/90 backdrop-blur-sm overflow-y-auto animate-fade-in">
  
  <div className="min-h-screen flex items-center justify-center p-2 sm:p-4 mt-20">
    
    {/* Modal */}
    <div className="relative w-full max-w-5xl bg-[#141414] rounded-xl overflow-hidden animate-scale-slow shadow-2xl">

      {/* Close Button */}
      <button
        onClick={onClose}
        className="absolute top-3 right-3 sm:top-4 sm:right-4 z-20 
        w-10 h-10 rounded-full bg-black/60 hover:bg-red-600 
        transition-all duration-300 flex items-center justify-center"
      >
        <i className="fa-solid fa-times text-white text-lg"></i>
      </button>

      {/* Hero Section */}
      <div className="relative h-[220px] sm:h-[300px] md:h-[400px] lg:h-[500px]">
        
        <img
          src={movie.img}
          alt={movie.title}
          className="w-full h-full object-cover"
          onError={(e) => {
            e.target.src = "https://picsum.photos/id/20/1200/700";
          }}
        />

        {/* Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#141414] via-black/40 to-transparent"></div>

        {/* Movie Info Overlay */}
        <div className="absolute bottom-0 left-0 p-4 sm:p-6 md:p-10 w-full">
          
          <h2 className="text-2xl sm:text-4xl md:text-5xl font-bold text-white mb-3">
            {movie.title}
          </h2>

          <div className="flex flex-wrap items-center gap-2 sm:gap-4 text-xs sm:text-sm text-white">
            <span className="text-green-500 font-semibold">
              {movie.rating}★ Match
            </span>

            <span>{movie.year}</span>

            <span className="border border-gray-400 px-2 py-0.5 rounded">
              {movie.maturity}
            </span>

            <span>{movie.duration}</span>
          </div>

          {/* Buttons */}
          <div className="flex flex-wrap gap-3 mt-5">
            
            <button className="bg-white text-black px-5 sm:px-7 py-2.5 rounded-md font-semibold hover:bg-gray-200 transition flex items-center">
              <i className="fa-solid fa-play mr-2"></i>
              Play
            </button>

            <button className="bg-gray-700/80 text-white px-5 sm:px-7 py-2.5 rounded-md font-semibold hover:bg-gray-600 transition flex items-center">
              <i className="fa-solid fa-plus mr-2"></i>
              My List
            </button>

          </div>
        </div>
      </div>

      {/* Content */}
      <div className="p-4 sm:p-6 md:p-8">

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

          {/* Left */}
          <div className="lg:col-span-2">

            <h3 className="text-white text-xl font-semibold mb-3">
              Overview
            </h3>

            <p className="text-gray-300 leading-relaxed text-sm sm:text-base">
              {movie.description ||
                `Experience the thrilling journey of ${movie.title}. This ${movie.genre} masterpiece will keep you on the edge of your seat.`}
            </p>

            {/* Details */}
            <div className="grid grid-cols-2 sm:grid-cols-2 gap-5 mt-6 text-sm">

              <div>
                <p className="text-gray-400 mb-1">Genre</p>
                <p className="text-white">{movie.genre || "Action, Drama"}</p>
              </div>

              <div>
                <p className="text-gray-400 mb-1">Cast</p>
                <p className="text-white">
                  {movie.cast || "Hollywood Stars"}
                </p>
              </div>

              <div>
                <p className="text-gray-400 mb-1">Director</p>
                <p className="text-white">
                  {movie.director || "Acclaimed Director"}
                </p>
              </div>

              <div>
                <p className="text-gray-400 mb-1">Language</p>
                <p className="text-white">
                  English, Hindi, Tamil
                </p>
              </div>

            </div>
          </div>

          {/* Right */}
          <div>

            <div className="bg-[#1f1f1f] rounded-xl p-4">
              
              <h4 className="text-white font-semibold mb-4">
                You May Also Like
              </h4>

              <div className="space-y-3">

                {[1, 2, 3].map((i) => (
                  <div
                    key={i}
                    className="flex gap-3 p-2 rounded-lg hover:bg-[#2a2a2a] transition cursor-pointer"
                  >
                    <img
                      src={`https://picsum.photos/id/${50 + i}/70/100`}
                      alt="movie"
                      className="w-14 h-20 object-cover rounded"
                    />

                    <div className="flex flex-col justify-center">
                      <p className="text-white text-sm font-medium">
                        Similar Title {i}
                      </p>

                      <p className="text-gray-400 text-xs">
                        2h 15m
                      </p>
                    </div>
                  </div>
                ))}

              </div>
            </div>

          </div>
        </div>

        {/* Footer Details */}
        <div className="mt-8 border-t border-gray-700 pt-6">

          <div className="grid grid-cols-2 md:grid-cols-4 gap-5 text-sm">

            <div>
              <p className="text-gray-400 text-xs mb-1">Available In</p>
              <p className="text-white">4K, HDR</p>
            </div>

            <div>
              <p className="text-gray-400 text-xs mb-1">Release Date</p>
              <p className="text-white">{movie.year}</p>
            </div>

            <div>
              <p className="text-gray-400 text-xs mb-1">Audio</p>
              <p className="text-white">Dolby Atmos</p>
            </div>

            <div>
              <p className="text-gray-400 text-xs mb-1">Subtitles</p>
              <p className="text-white">English, Hindi</p>
            </div>

          </div>

        </div>
      </div>
    </div>
  </div>
</div>
  );
};

export default MovieModal;