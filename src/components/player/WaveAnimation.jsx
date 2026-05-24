import React from 'react';

const WaveAnimation = ({ isPlaying }) => {
  if (!isPlaying) return null;
  
  const bars = Array.from({ length: 20 }, (_, i) => i);
  
  return (
    <div className="flex items-center gap-[3px] h-12">
      {bars.map((i) => (
        <div
          key={i}
          className="w-1 bg-gradient-to-t from-purple-400 to-pink-400 rounded-full"
          style={{
            height: `${Math.sin(i * 0.5) * 20 + 15}px`,
            animation: `wave 1.2s ease-in-out infinite`,
            animationDelay: `${i * 0.05}s`,
          }}
        />
      ))}
    </div>
  );
};

export default WaveAnimation;