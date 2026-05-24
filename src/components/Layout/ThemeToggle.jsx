import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FiSun, FiMoon, FiMonitor } from 'react-icons/fi';
import { useTheme } from '../../contexts/ThemeContext';

const ThemeToggle = () => {
  const { theme, toggleTheme } = useTheme();
  const [isHovered, setIsHovered] = useState(false);

  const themes = [
    { id: 'light', icon: FiSun, label: 'Light Mode', bg: 'from-yellow-400 to-orange-400' },
    { id: 'dark', icon: FiMoon, label: 'Dark Mode', bg: 'from-indigo-500 to-purple-500' },
    { id: 'system', icon: FiMonitor, label: 'System Default', bg: 'from-gray-400 to-gray-600' }
  ];

  return (
    <div className="relative">
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={toggleTheme}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        className="relative p-2 rounded-xl bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 transition-all"
      >
        {theme === 'light' ? <FiSun size={20} className="text-yellow-500" /> : <FiMoon size={20} className="text-purple-400" />}
      </motion.button>

      {isHovered && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="absolute top-full right-0 mt-2 glass-card p-2 min-w-[160px] z-50"
        >
          <p className="text-xs font-semibold px-3 py-1 text-gray-500">Theme Settings</p>
          {themes.map(t => (
            <button
              key={t.id}
              onClick={() => {
                if (t.id === 'light') document.documentElement.classList.remove('dark');
                else if (t.id === 'dark') document.documentElement.classList.add('dark');
                localStorage.setItem('app_theme', JSON.stringify(t.id));
                window.location.reload();
              }}
              className={`w-full flex items-center gap-2 px-3 py-2 rounded-lg text-sm transition-all ${theme === t.id ? 'bg-gradient-to-r from-purple-500/20 to-pink-500/20' : 'hover:bg-gray-100 dark:hover:bg-gray-700'}`}
            >
              <t.icon size={14} />
              {t.label}
            </button>
          ))}
        </motion.div>
      )}
    </div>
  );
};

export default ThemeToggle;