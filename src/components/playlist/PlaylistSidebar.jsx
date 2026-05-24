import React, { useState } from 'react';
import { useLocalStorage } from '../../hooks/useLocalStorage';

const PlaylistSidebar = ({ songs, currentSong, onSelectSong, isPlaying }) => {
  const [favorites, setFavorites] = useLocalStorage('favorites', []);
  const [searchTerm, setSearchTerm] = useState('');
  
  const toggleFavorite = (songId) => {
    if (favorites.includes(songId)) {
      setFavorites(favorites.filter(id => id !== songId));
    } else {
      setFavorites([...favorites, songId]);
    }
  };
  
  const filteredSongs = songs.filter(song => 
    song.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    song.artist.toLowerCase().includes(searchTerm.toLowerCase())
  );
  
  return (
    <div className="glass-effect rounded-2xl overflow-hidden h-[calc(100vh-2rem)] flex flex-col">
      <div className="p-5 border-b border-white/10">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center">
            <i className="fas fa-headphones text-white text-lg"></i>
          </div>
          <div>
            <h2 className="text-white font-bold text-lg">My Playlist</h2>
            <p className="text-gray-400 text-xs">{songs.length} songs • {favorites.length} favorites</p>
          </div>
        </div>
        <div className="relative">
          <i className="fas fa-search absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-sm"></i>
          <input 
            type="text" 
            placeholder="Search songs..." 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-white/5 border border-white/10 rounded-xl py-2 pl-10 pr-4 text-white text-sm placeholder:text-gray-500 focus:outline-none focus:border-purple-500 transition-colors"
          />
        </div>
      </div>
      
      <div className="flex-1 overflow-y-auto custom-scroll">
        {filteredSongs.map((song) => (
          <div
            key={song.id}
            onClick={() => onSelectSong(song)}
            className={`group flex items-center justify-between p-3 mx-2 my-1 rounded-xl cursor-pointer transition-all duration-200 ${
              currentSong?.id === song.id 
                ? 'bg-purple-500/20 border border-purple-500/30' 
                : 'hover:bg-white/5'
            }`}
          >
            <div className="flex items-center gap-3 flex-1 min-w-0">
              <div className="relative">
                <div className={`w-10 h-10 rounded-lg bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center text-white font-bold text-sm`}>
                  {currentSong?.id === song.id && isPlaying ? (
                    <i className="fas fa-volume-up text-xs"></i>
                  ) : (
                    song.id
                  )}
                </div>
                {currentSong?.id === song.id && isPlaying && (
                  <div className="absolute -top-1 -right-1 w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
                )}
              </div>
              <div className="flex-1 min-w-0">
                <p className={`text-sm font-medium truncate ${currentSong?.id === song.id ? 'text-purple-400' : 'text-white'}`}>
                  {song.title}
                </p>
                <p className="text-gray-400 text-xs truncate">{song.artist}</p>
              </div>
            </div>
            
            <div className="flex items-center gap-2">
              <span className="text-gray-500 text-xs hidden sm:inline">{song.duration}</span>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  toggleFavorite(song.id);
                }}
                className={`w-8 h-8 rounded-full flex items-center justify-center transition-colors ${
                  favorites.includes(song.id) ? 'text-yellow-400' : 'text-gray-400 hover:text-yellow-400'
                }`}
              >
                <i className={`fas ${favorites.includes(song.id) ? 'fa-star' : 'fa-star'}`}></i>
              </button>
            </div>
          </div>
        ))}
      </div>
      
      <div className="p-4 border-t border-white/10">
        <div className="glass-effect rounded-xl p-3">
          <div className="flex items-center gap-2 text-gray-300 text-xs">
            <i className="fas fa-database"></i>
            <span>Data saved locally</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PlaylistSidebar;