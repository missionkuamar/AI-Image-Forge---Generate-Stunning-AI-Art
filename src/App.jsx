import React, { useState } from 'react';
import { BrowserRouter, Routes, Route, useLocation, useNavigate } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { AnimatePresence, motion } from 'framer-motion';
import { FiPlus } from 'react-icons/fi';
import { DashboardProvider } from './contexts/DashboardContext';
import { ThemeProvider } from './contexts/ThemeContext';
import Header from './components/Layout/Header';
import Sidebar from './components/Layout/Sidebar';

// Pages
import Dashboard from './pages/Dashboard';
import SchedulePost from './pages/SchedulePost';
import ScheduledPosts from './pages/ScheduledPosts';
import Drafts from './pages/Drafts';
import Published from './pages/Published';
import Activity from './pages/Activity';
import Analytics from './pages/Analytics';
import Settings from './pages/Settings';

// Components
import MultiPlatformPost from './components/Posts/MultiPlatformPost';

function AppRoutes() {
  const location = useLocation();
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [isPostModalOpen, setIsPostModalOpen] = useState(false);
  const currentPath = location.pathname;

  const pageVariants = {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    exit: { opacity: 0, y: -20 }
  };

  return (
    <div className="min-h-screen flex bg-gradient-to-br from-gray-50 via-gray-100 to-gray-200 dark:from-gray-900 dark:via-gray-900 dark:to-gray-800">
      <Sidebar 
        isOpen={sidebarOpen} 
        onClose={() => setSidebarOpen(false)} 
        currentPath={currentPath}
        navigate={navigate}
      />
      
      <div className="flex-1 overflow-x-hidden">
        <div className="p-4 md:p-6 lg:p-8">
          <Header onMenuClick={() => setSidebarOpen(true)} />
          
          <AnimatePresence mode="wait">
            <motion.div
              key={location.pathname}
              variants={pageVariants}
              initial="initial"
              animate="animate"
              exit="exit"
              transition={{ duration: 0.3 }}
            >
              <Routes location={location} key={location.pathname}>
                <Route path="/" element={<Dashboard />} />
                <Route path="/dashboard" element={<Dashboard />} />
                <Route path="/schedule" element={<SchedulePost />} />
                <Route path="/scheduled" element={<ScheduledPosts />} />
                <Route path="/drafts" element={<Drafts />} />
                <Route path="/published" element={<Published />} />
                <Route path="/activity" element={<Activity />} />
                <Route path="/analytics" element={<Analytics />} />
                <Route path="/settings" element={<Settings />} />
              </Routes>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
      
      {/* FAB for quick post - only show on dashboard and schedule pages */}
      {(currentPath === '/' || currentPath === '/dashboard') && (
        <button
          onClick={() => setIsPostModalOpen(true)}
          className="fixed bottom-6 right-6 z-40 w-14 h-14 rounded-full bg-gradient-to-r from-purple-500 to-pink-500 text-white shadow-2xl flex items-center justify-center hover:scale-110 transition-all duration-300 group"
        >
          <FiPlus size={24} className="group-hover:rotate-90 transition-transform duration-300" />
        </button>
      )}
      
      <MultiPlatformPost isOpen={isPostModalOpen} onClose={() => setIsPostModalOpen(false)} />
      
      <Toaster
        position="top-right"
        toastOptions={{
          duration: 3000,
          style: {
            background: '#363636',
            color: '#fff',
            borderRadius: '12px',
          },
          success: {
            iconTheme: {
              primary: '#10B981',
              secondary: '#fff',
            },
          },
          error: {
            iconTheme: {
              primary: '#EF4444',
              secondary: '#fff',
            },
          },
        }}
      />
    </div>
  );
}

function App() {
  return (
    <ThemeProvider>
      <DashboardProvider>
        <BrowserRouter>
          <AppRoutes />
        </BrowserRouter>
      </DashboardProvider>
    </ThemeProvider>
  );
}

export default App;