import React from 'react';
import WaveAnimation from '../player/WaveAnimation';

const Header = ({ isPlaying }) => {
  return (
    <header className="flex justify-between items-center mb-6 md:mb-8">
      <div className="flex items-center gap-2">
        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center">
          <i className="fas fa-music text-white text-xl"></i>
        </div>
        <h1 className="text-2xl md:text-3xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
          Harmony Flow
        </h1>
      </div>
      <div className="flex items-center gap-3">
        <WaveAnimation isPlaying={isPlaying} />
        <div className="glass-effect px-4 py-2 rounded-full hidden md:block">
          <i className="fas fa-circle text-green-500 text-xs mr-2"></i>
          <span className="text-white text-sm">Ready to play</span>
        </div>
      </div>
    </header>
  );
};

export default Header;