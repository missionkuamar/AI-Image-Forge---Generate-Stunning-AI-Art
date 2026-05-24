export const albums = [
  {
    id: 1,
    title: "Midnight Echoes",
    artist: "Luna Wave",
    cover: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=300&h=300&fit=crop",
    color: "from-indigo-600 to-purple-600"
  },
  {
    id: 2,
    title: "Urban Dreams",
    artist: "Neon City",
    cover: "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=300&h=300&fit=crop",
    color: "from-blue-600 to-cyan-600"
  },
  {
    id: 3,
    title: "Acoustic Journey",
    artist: "Forest Melodies",
    cover: "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=300&h=300&fit=crop",
    color: "from-emerald-600 to-teal-600"
  },
  {
    id: 4,
    title: "Electric Soul",
    artist: "Volt Beats",
    cover: "https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=300&h=300&fit=crop",
    color: "from-red-600 to-orange-600"
  },
  {
    id: 5,
    title: "Chill Lofi",
    artist: "Study Beats",
    cover: "https://images.unsplash.com/photo-1487180144351-b8472da7d491?w=300&h=300&fit=crop",
    color: "from-amber-600 to-yellow-600"
  },
  {
    id: 6,
    title: "Rock Legacy",
    artist: "Thunder Road",
    cover: "https://images.unsplash.com/photo-1498038432885-c6f3f1b912ee?w=300&h=300&fit=crop",
    color: "from-slate-600 to-gray-600"
  }
];

export const playlistSongs = [
  { id: 1, title: "Starlight Dreams", artist: "Luna Wave", duration: "3:45", album: "Midnight Echoes" },
  { id: 2, title: "City Lights", artist: "Neon City", duration: "4:12", album: "Urban Dreams" },
  { id: 3, title: "Morning Rain", artist: "Forest Melodies", duration: "3:28", album: "Acoustic Journey" },
  { id: 4, title: "Electric Pulse", artist: "Volt Beats", duration: "5:01", album: "Electric Soul" },
  { id: 5, title: "Study Session", artist: "Study Beats", duration: "2:58", album: "Chill Lofi" },
  { id: 6, title: "Thunder Struck", artist: "Thunder Road", duration: "4:35", album: "Rock Legacy" },
  { id: 7, title: "Neon Dreams", artist: "Luna Wave", duration: "3:52", album: "Midnight Echoes" },
  { id: 8, title: "Ocean Waves", artist: "Forest Melodies", duration: "4:20", album: "Acoustic Journey" }
];

export const initialPlayerState = {
  currentSong: playlistSongs[0],
  isPlaying: false,
  volume: 70,
  progress: 0
};