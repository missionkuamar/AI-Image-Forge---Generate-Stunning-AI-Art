import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Contact from './components/Contact';

function App() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <main>
        <Hero />
        <Skills />
        <Projects />
        <Contact />
      </main>
      <footer className="py-6 text-center text-gray-500 border-t border-white/10">
        <p>© 2024 Alex Rivera. Built with React & Tailwind CSS.</p>
      </footer>
    </div>
  );
}

export default App;