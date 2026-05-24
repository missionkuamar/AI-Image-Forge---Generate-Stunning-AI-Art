import React from 'react';

const Hero = () => {
  return (
    <section id="hero" className="min-h-screen flex items-center justify-center pt-20 px-6">
      <div className="container mx-auto text-center animate-slide-up">
        <div className="relative inline-block">
          <div className="absolute inset-0 bg-gradient-radial from-indigo-500/20 to-transparent blur-3xl"></div>
          <h1 className="text-5xl md:text-7xl font-bold mb-6 relative">
            <span className="text-gradient">Alex Rivera</span>
          </h1>
        </div>
        
        <div className="overflow-hidden mb-6">
          <h2 className="text-2xl md:text-4xl text-gray-300">
            Building the future with
            <span className="text-gradient block md:inline md:ml-3 animate-pulse">Code & Creativity</span>
          </h2>
        </div>
        
        <p className="text-gray-400 max-w-2xl mx-auto mb-8 text-lg">
          Full-stack developer with 6+ years of experience creating scalable web applications.
          Specialized in React, Node.js, and cloud architecture.
        </p>
        
        <div className="flex gap-4 justify-center flex-wrap">
          <a
            href="#projects"
            className="px-8 py-3 bg-gradient-to-r from-indigo-500 to-purple-600 rounded-full font-semibold hover:scale-105 transition-transform duration-300 shadow-lg shadow-indigo-500/30"
          >
            View Projects
          </a>
          <a
            href="#contact"
            className="px-8 py-3 glass-card rounded-full font-semibold hover:scale-105 transition-transform duration-300"
          >
            Contact Me
          </a>
        </div>

        <div className="mt-12 flex gap-6 justify-center text-3xl">
          <div className="animate-float cursor-pointer hover:text-indigo-400 transition-colors">⚛️</div>
          <div className="animate-float cursor-pointer hover:text-indigo-400 transition-colors" style={{ animationDelay: '0.2s' }}>🚀</div>
          <div className="animate-float cursor-pointer hover:text-indigo-400 transition-colors" style={{ animationDelay: '0.4s' }}>💡</div>
          <div className="animate-float cursor-pointer hover:text-indigo-400 transition-colors" style={{ animationDelay: '0.6s' }}>🎯</div>
        </div>
      </div>
    </section>
  );
};

export default Hero;