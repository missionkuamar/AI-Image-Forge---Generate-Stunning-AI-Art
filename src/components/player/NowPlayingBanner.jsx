import React from 'react';

const NowPlayingBanner = ({ currentSong }) => {
  return (
    <div className="glass-effect rounded-2xl p-4 flex items-center justify-between flex-wrap gap-3">
      <div className="flex items-center gap-3">
        <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center animate-pulse">
          <i className="fas fa-play text-white"></i>
        </div>
        <div>
          <p className="text-gray-300 text-xs">NOW PLAYING</p>
          <p className="text-white font-semibold text-sm">{currentSong.title}</p>
          <p className="text-gray-400 text-xs">{currentSong.artist}</p>
        </div>
      </div>
      <div className="flex items-center gap-4">
        <i className="fas fa-heart text-purple-400 cursor-pointer hover:scale-110 transition-transform"></i>
        <i className="fas fa-share-alt text-gray-400 cursor-pointer hover:text-white transition-colors"></i>
        <i className="fas fa-list-ul text-gray-400 cursor-pointer hover:text-white transition-colors"></i>
      </div>
    </div>
  );
};

export default NowPlayingBanner;