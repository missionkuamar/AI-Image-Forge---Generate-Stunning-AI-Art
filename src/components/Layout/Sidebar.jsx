import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  FiBarChart2, FiCalendar, FiActivity, FiSettings, 
  FiTrendingUp, FiUsers, FiVideo, FiCamera, FiMenu, FiX,
  FiSend, FiClock, FiEdit, FiDatabase, FiSun, FiMoon,
  FiHome, FiCheckCircle, FiFileText
} from 'react-icons/fi';
import { useDashboard } from '../../contexts/DashboardContext';
import { useTheme } from '../../contexts/ThemeContext';

const Sidebar = ({ isOpen, onClose, currentPath, navigate }) => {
  const { toggleTheme } = useTheme();
  const { state } = useDashboard();

  const menuItems = [
    { 
      id: 'dashboard', 
      path: '/dashboard', 
      label: 'Dashboard', 
      icon: FiHome, 
      color: 'from-blue-500 to-cyan-500' 
    },
    { 
      id: 'schedule', 
      path: '/schedule', 
      label: 'Schedule Post', 
      icon: FiCalendar, 
      color: 'from-purple-500 to-pink-500' 
    },
    { 
      id: 'scheduled', 
      path: '/scheduled', 
      label: 'Scheduled', 
      icon: FiClock, 
      color: 'from-orange-500 to-red-500', 
      badge: state.scheduledPosts?.filter(p => p.status === 'scheduled').length 
    },
    { 
      id: 'drafts', 
      path: '/drafts', 
      label: 'Drafts', 
      icon: FiEdit, 
      color: 'from-yellow-500 to-amber-500', 
      badge: state.scheduledPosts?.filter(p => p.status === 'draft').length 
    },
    { 
      id: 'published', 
      path: '/published', 
      label: 'Published', 
      icon: FiCheckCircle, 
      color: 'from-green-500 to-emerald-500', 
      badge: state.scheduledPosts?.filter(p => p.status === 'published').length 
    },
    { 
      id: 'activity', 
      path: '/activity', 
      label: 'Activity', 
      icon: FiActivity, 
      color: 'from-indigo-500 to-purple-500' 
    },
    { 
      id: 'analytics', 
      path: '/analytics', 
      label: 'Analytics', 
      icon: FiTrendingUp, 
      color: 'from-red-500 to-pink-500' 
    },
    { 
      id: 'settings', 
      path: '/settings', 
      label: 'Settings', 
      icon: FiSettings, 
      color: 'from-gray-500 to-gray-700' 
    },
  ];

  const handleNavigation = (path) => {
    navigate(path);
    if (window.innerWidth < 1024) onClose();
  };

  const isActive = (path) => {
    if (path === '/dashboard' && currentPath === '/') return true;
    return currentPath === path;
  };

  return (
    <AnimatePresence>
      {(isOpen || window.innerWidth >= 1024) && (
        <>
          {/* Backdrop for mobile */}
          {isOpen && window.innerWidth < 1024 && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/50 z-40 lg:hidden"
              onClick={onClose}
            />
          )}
          
          <motion.aside
            initial={window.innerWidth < 1024 ? { x: -280 } : false}
            animate={window.innerWidth < 1024 ? { x: isOpen ? 0 : -280 } : {}}
            exit={{ x: -280 }}
            transition={{ type: 'spring', damping: 20 }}
            className="fixed lg:relative z-50 w-72 h-full bg-gradient-to-b from-gray-900 via-gray-900 to-gray-800 dark:from-gray-950 dark:via-gray-950 dark:to-gray-900 shadow-2xl overflow-y-auto"
          >
            <div className="flex flex-col h-full">
              {/* Logo Area */}
              <div className="p-6 border-b border-gray-700/50">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-pink-500 rounded-xl flex items-center justify-center shadow-lg">
                      <FiTrendingUp className="text-white text-xl" />
                    </div>
                    <div>
                      <h1 className="text-xl font-bold text-white">SocialSync</h1>
                      <p className="text-xs text-gray-400">Pro Dashboard</p>
                    </div>
                  </div>
                  <button onClick={onClose} className="lg:hidden text-gray-400 hover:text-white transition">
                    <FiX size={24} />
                  </button>
                </div>
              </div>

              {/* Navigation */}
              <nav className="flex-1 p-4 space-y-2">
                {menuItems.map(item => (
                  <motion.button
                    key={item.id}
                    whileHover={{ x: 5 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => handleNavigation(item.path)}
                    className={`w-full flex items-center justify-between px-4 py-3 rounded-xl transition-all ${
                      isActive(item.path)
                        ? `bg-gradient-to-r ${item.color} text-white shadow-lg`
                        : 'text-gray-400 hover:text-white hover:bg-gray-800/50'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <item.icon size={20} />
                      <span className="font-medium">{item.label}</span>
                    </div>
                    {item.badge > 0 && (
                      <span className={`text-xs px-2 py-0.5 rounded-full ${
                        isActive(item.path) ? 'bg-white/20' : 'bg-gray-700'
                      }`}>
                        {item.badge}
                      </span>
                    )}
                  </motion.button>
                ))}
              </nav>

              {/* Footer */}
              <div className="p-4 border-t border-gray-700/50 space-y-3">
                <button
                  onClick={toggleTheme}
                  className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-gray-400 hover:text-white hover:bg-gray-800/50 transition-all"
                >
                  <FiSun size={20} className="text-yellow-500" />
                  <FiMoon size={20} className="text-purple-400" />
                  <span>Toggle Theme</span>
                </button>
                
                <div className="px-4 py-3 bg-gray-800/30 rounded-xl">
                  <div className="flex justify-between text-xs text-gray-400 mb-2">
                    <span>Storage Used</span>
                    <span>2.3 GB / 5 GB</span>
                  </div>
                  <div className="w-full bg-gray-700 rounded-full h-1.5">
                    <div className="bg-gradient-to-r from-purple-500 to-pink-500 h-1.5 rounded-full w-[46%]"></div>
                  </div>
                </div>
              </div>
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
};

export default Sidebar;