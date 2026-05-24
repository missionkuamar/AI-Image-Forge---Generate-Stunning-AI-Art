import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import ScrollToTop from './components/ScrollToTop';
import { useLocalStorage } from './hooks/useLocalStorage';

function App() {
  const [userPref] = useLocalStorage('netflix_preferences', {
    userId: 'user_' + Math.random().toString(36).substr(2, 9),
    visitedAt: new Date().toISOString()
  });

  console.log('🎬 Netflix Clone Loaded - User:', userPref);

  return (
    <Router>
      <ScrollToTop />
      <div className="min-h-screen bg-netflix-dark">
        <Navbar />
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/movies" element={<HomePage />} />
          <Route path="/tv-shows" element={<HomePage />} />
          <Route path="/my-list" element={<HomePage />} />
        </Routes>
        <Footer />
      </div>
    </Router>
  );
}

export default App;