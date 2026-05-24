// src/components/Navbar.jsx
import React, { useState, useEffect } from 'react';

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${
      scrolled ? 'bg-black/95 backdrop-blur-md' : 'bg-gradient-to-b from-black/80 to-transparent'
    }`}>
      <div className="flex items-center justify-between px-4 sm:px-6 md:px-8 lg:px-12 py-3 md:py-4">
        {/* Logo */}
        <div className="flex items-center gap-4 md:gap-8">
          <h1 className="text-netflix-red text-2xl sm:text-3xl md:text-4xl font-bold tracking-tighter cursor-pointer hover:scale-105 transition-transform">
            STREAM
          </h1>
          
          {/* Desktop Navigation */}
          <div className="hidden lg:flex gap-6 text-sm font-medium">
            <a href="#" className="hover:text-gray-300 transition text-white">Home</a>
            <a href="#" className="hover:text-gray-300 transition text-gray-300">TV Shows</a>
            <a href="#" className="hover:text-gray-300 transition text-gray-300">Movies</a>
            <a href="#" className="hover:text-gray-300 transition text-gray-300">New & Popular</a>
            <a href="#" className="hover:text-gray-300 transition text-gray-300">My List</a>
            <a href="#" className="hover:text-gray-300 transition text-gray-300">Browse by Language</a>
          </div>
        </div>
        
        {/* Right Icons */}
        <div className="flex items-center gap-3 sm:gap-4">
          <i className="fa-solid fa-search text-white cursor-pointer hover:text-gray-300 text-base sm:text-lg"></i>
          <div className="hidden sm:block">
            <i className="fa-regular fa-bell text-white cursor-pointer hover:text-gray-300 text-base sm:text-lg"></i>
          </div>
          
          {/* Mobile Menu Button */}
          <button 
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden text-white text-xl"
          >
            <i className={`fa-solid ${mobileMenuOpen ? 'fa-times' : 'fa-bars'}`}></i>
          </button>
          
          <div className="hidden sm:flex items-center gap-2">
            <div className="w-7 h-7 sm:w-8 sm:h-8 rounded bg-netflix-red flex items-center justify-center cursor-pointer hover:bg-red-700 transition">
              <i className="fa-solid fa-user text-white text-xs sm:text-sm"></i>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      <div className={`lg:hidden bg-black/95 backdrop-blur-md transition-all duration-300 overflow-hidden ${
        mobileMenuOpen ? 'max-h-96 border-t border-gray-800' : 'max-h-0'
      }`}>
        <div className="flex flex-col space-y-3 px-4 py-4">
          <a href="#" className="text-white hover:text-netflix-red transition py-2">Home</a>
          <a href="#" className="text-gray-300 hover:text-netflix-red transition py-2">TV Shows</a>
          <a href="#" className="text-gray-300 hover:text-netflix-red transition py-2">Movies</a>
          <a href="#" className="text-gray-300 hover:text-netflix-red transition py-2">New & Popular</a>
          <a href="#" className="text-gray-300 hover:text-netflix-red transition py-2">My List</a>
          <a href="#" className="text-gray-300 hover:text-netflix-red transition py-2">Browse by Language</a>
          <div className="pt-2 border-t border-gray-800">
            <div className="flex items-center gap-3">
              <i className="fa-regular fa-bell text-white"></i>
              <span className="text-white">Notifications</span>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;