// src/components/layout/Header.jsx
import React from 'react';
import { Sparkles, Image, Zap } from 'lucide-react';

const Header = () => {
  return (
    <header className="text-center mb-8 md:mb-12 animate-fadeIn">
      <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-lg rounded-full px-4 py-2 mb-4 border border-white/20">
        <Sparkles className="w-4 h-4 md:w-5 md:h-5 text-yellow-400" />
        <span className="text-xs md:text-sm font-medium text-white">AI Powered Creation</span>
        <Zap className="w-3 h-3 md:w-4 md:h-4 text-purple-400" />
      </div>
      
      <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-3">
        <span className="bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
          AI Image Forge
        </span>
      </h1>
      
      <p className="text-gray-300 text-sm md:text-base max-w-2xl mx-auto px-4">
        Transform your imagination into stunning visuals — Inspired by Midjourney & DALL·E
      </p>
      
      <div className="flex justify-center gap-2 mt-4">
        <div className="flex items-center gap-1 text-xs text-gray-400">
          <Image className="w-3 h-3" />
          <span>HD Quality</span>
        </div>
        <div className="w-1 h-1 bg-gray-500 rounded-full"></div>
        <div className="flex items-center gap-1 text-xs text-gray-400">
          <Sparkles className="w-3 h-3" />
          <span>4K Resolution</span>
        </div>
      </div>
    </header>
  );
};

export default Header;