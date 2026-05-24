import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FiBell, FiSearch, FiMenu } from 'react-icons/fi';
import ThemeToggle from './ThemeToggle';

const Header = ({ onMenuClick }) => {
  const [currentTime, setCurrentTime] = useState(new Date());
  const [greeting, setGreeting] = useState('');

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const hour = currentTime.getHours();
    if (hour < 12) setGreeting('Good Morning');
    else if (hour < 18) setGreeting('Good Afternoon');
    else setGreeting('Good Evening');
  }, [currentTime]);

  return (
    <motion.header
      initial={{ y: -50, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      className="glass-card px-6 py-4 mb-6 sticky top-4 z-20"
    >
      <div className="flex justify-between items-center flex-wrap gap-4">
        <div className="flex items-center gap-4">
          <button onClick={onMenuClick} className="lg:hidden p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700">
            <FiMenu size={24} />
          </button>
          <div>
            <h1 className="text-2xl font-bold gradient-text">SocialSync Pro</h1>
            <p className="text-sm text-gray-500">{greeting}, John! 👋</p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="hidden md:flex items-center gap-2 px-4 py-2 bg-gray-100 dark:bg-gray-700 rounded-xl">
            <FiSearch className="text-gray-400" />
            <input type="text" placeholder="Quick search..." className="bg-transparent outline-none text-sm w-64" />
          </div>
          
          <ThemeToggle />
          
          <button className="relative p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700">
            <FiBell size={20} />
            <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full animate-pulse"></span>
          </button>
          
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center text-white font-bold shadow-lg">
            JD
          </div>
        </div>
      </div>
    </motion.header>
  );
};

export default Header;