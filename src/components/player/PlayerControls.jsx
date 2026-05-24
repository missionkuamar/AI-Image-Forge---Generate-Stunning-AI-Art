import React from 'react';

const PlayerControls = ({ 
  isPlaying, 
  onPlayPause, 
  onNext, 
  onPrevious, 
  volume, 
  onVolumeChange,
  progress,
  onProgressChange,
  currentSong 
}) => {
  return (
    <div className="glass-effect rounded-2xl p-5">
      {/* Current Song Info */}
      <div className="text-center mb-6">
        <h3 className="text-white font-bold text-lg truncate">{currentSong?.title}</h3>
        <p className="text-gray-400 text-sm">{currentSong?.artist}</p>
      </div>
      
      {/* Progress Bar */}
      <div className="mb-6">
        <input
          type="range"
          min="0"
          max="100"
          value={progress}
          onChange={(e) => onProgressChange(parseInt(e.target.value))}
          className="w-full h-1 bg-white/20 rounded-lg appearance-none cursor-pointer [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-3 [&::-webkit-slider-thumb]:h-3 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-purple-500"
        />
        <div className="flex justify-between text-gray-400 text-xs mt-2">
          <span>{Math.floor(progress / 100 * 3)}:{(Math.floor(progress / 100 * 3) * 60) % 60}</span>
          <span>3:45</span>
        </div>
      </div>
      
      {/* Control Buttons */}
      <div className="flex items-center justify-center gap-4 mb-6">
        <button 
          onClick={onPrevious}
          className="w-12 h-12 rounded-full bg-white/10 hover:bg-white/20 transition-all flex items-center justify-center text-white hover:scale-110"
        >
          <i className="fas fa-backward-step text-lg"></i>
        </button>
        
        <button 
          onClick={onPlayPause}
          className="w-16 h-16 rounded-full bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 transition-all flex items-center justify-center text-white shadow-lg hover:scale-110"
        >
          <i className={`fas fa-${isPlaying ? 'pause' : 'play'} text-2xl ml-${isPlaying ? '0' : '1'}`}></i>
        </button>
        
        <button 
          onClick={onNext}
          className="w-12 h-12 rounded-full bg-white/10 hover:bg-white/20 transition-all flex items-center justify-center text-white hover:scale-110"
        >
          <i className="fas fa-forward-step text-lg"></i>
        </button>
      </div>
      
      {/* Volume Control */}
      <div className="flex items-center gap-3">
        <i className={`fas fa-volume-${volume === 0 ? 'mute' : volume < 50 ? 'down' : 'up'} text-gray-400 text-sm`}></i>
        <input
          type="range"
          min="0"
          max="100"
          value={volume}
          onChange={(e) => onVolumeChange(parseInt(e.target.value))}
          className="flex-1 h-1 bg-white/20 rounded-lg appearance-none cursor-pointer [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-3 [&::-webkit-slider-thumb]:h-3 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-purple-500"
        />
        <span className="text-gray-400 text-xs w-8">{volume}%</span>
      </div>
    </div>
  );
};

export default PlayerControls;