import React, { useState, useEffect } from 'react';
import Header from './components/layout/Header';
import Footer from './components/layout/Footer';
import PlaylistSidebar from './components/playlist/PlaylistSidebar';
import PlayerControls from './components/player/PlayerControls';
import AlbumCard from './components/albums/AlbumCard';
import NowPlayingBanner from './components/player/NowPlayingBanner';
import { useLocalStorage } from './hooks/useLocalStorage';
import { albums, playlistSongs, initialPlayerState } from './data/sampleData';

function App() {
  // State Management
  const [playerState, setPlayerState] = useLocalStorage('playerState', initialPlayerState);
  const [currentSong, setCurrentSong] = useState(playerState.currentSong);
  const [isPlaying, setIsPlaying] = useState(playerState.isPlaying);
  const [volume, setVolume] = useState(playerState.volume);
  const [progress, setProgress] = useState(playerState.progress);

  // Persist player state to localStorage
  useEffect(() => {
    setPlayerState({ currentSong, isPlaying, volume, progress });
  }, [currentSong, isPlaying, volume, progress, setPlayerState]);

  // Auto-advance playback simulation
  useEffect(() => {
    let interval;
    if (isPlaying) {
      interval = setInterval(() => {
        setProgress(prev => {
          if (prev >= 100) {
            handleNext();
            return 0;
          }
          return prev + 0.5;
        });
      }, 100);
    }
    return () => clearInterval(interval);
  }, [isPlaying, currentSong]);

  // Player Event Handlers
  const handlePlayPause = () => setIsPlaying(!isPlaying);
  
  const handleNext = () => {
    const currentIndex = playlistSongs.findIndex(song => song.id === currentSong.id);
    const nextIndex = (currentIndex + 1) % playlistSongs.length;
    setCurrentSong(playlistSongs[nextIndex]);
    setProgress(0);
    setIsPlaying(true);
  };
  
  const handlePrevious = () => {
    const currentIndex = playlistSongs.findIndex(song => song.id === currentSong.id);
    const prevIndex = (currentIndex - 1 + playlistSongs.length) % playlistSongs.length;
    setCurrentSong(playlistSongs[prevIndex]);
    setProgress(0);
    setIsPlaying(true);
  };
  
  const handleSelectSong = (song) => {
    setCurrentSong(song);
    setProgress(0);
    setIsPlaying(true);
  };
  
  const handleAlbumClick = (album) => {
    const albumSong = playlistSongs.find(song => song.album === album.title);
    if (albumSong) handleSelectSong(albumSong);
  };

  return (
    <div className="min-h-screen p-4 md:p-6">
      <div className="max-w-7xl mx-auto">
        <Header isPlaying={isPlaying} />
        
        <div className="grid lg:grid-cols-3 gap-6">
          {/* Left Sidebar - Playlist */}
          <div className="lg:col-span-1 order-2 lg:order-1">
            <PlaylistSidebar 
              songs={playlistSongs}
              currentSong={currentSong}
              onSelectSong={handleSelectSong}
              isPlaying={isPlaying}
            />
          </div>
          
          {/* Right Column - Player & Content */}
          <div className="lg:col-span-2 order-1 lg:order-2 space-y-6">
            <PlayerControls 
              isPlaying={isPlaying}
              onPlayPause={handlePlayPause}
              onNext={handleNext}
              onPrevious={handlePrevious}
              volume={volume}
              onVolumeChange={setVolume}
              progress={progress}
              onProgressChange={setProgress}
              currentSong={currentSong}
            />
            
            {/* Featured Albums Section */}
            <section>
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-white font-bold text-xl">Featured Albums</h2>
                <button className="text-purple-400 text-sm hover:text-purple-300 transition-colors">
                  View All <i className="fas fa-arrow-right ml-1"></i>
                </button>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                {albums.map(album => (
                  <AlbumCard key={album.id} album={album} onClick={handleAlbumClick} />
                ))}
              </div>
            </section>
            
            <NowPlayingBanner currentSong={currentSong} />
          </div>
        </div>
        
        <Footer />
      </div>
    </div>
  );
}

export default App;