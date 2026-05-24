import React from 'react';

const AlbumCard = ({ album, onClick }) => {
  return (
    <div 
      onClick={() => onClick(album)}
      className="group cursor-pointer transform transition-all duration-300 hover:scale-105"
    >
      <div className="relative overflow-hidden rounded-2xl shadow-2xl">
        <img 
          src={album.cover} 
          alt={album.title}
          className="w-full h-48 object-cover transition-transform duration-500 group-hover:scale-110"
          loading="lazy"
        />
        <div className={`absolute inset-0 bg-gradient-to-t ${album.color} opacity-0 group-hover:opacity-40 transition-opacity duration-300`} />
        <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/80 to-transparent translate-y-full group-hover:translate-y-0 transition-transform duration-300">
          <button className="w-full py-2 bg-purple-500 rounded-full text-white font-semibold text-sm hover:bg-purple-600 transition-colors">
            <i className="fas fa-play mr-2"></i> Play Now
          </button>
        </div>
      </div>
      <div className="mt-3">
        <h3 className="font-semibold text-white text-sm truncate">{album.title}</h3>
        <p className="text-gray-400 text-xs mt-1">{album.artist}</p>
      </div>
    </div>
  );
};

export default AlbumCard;