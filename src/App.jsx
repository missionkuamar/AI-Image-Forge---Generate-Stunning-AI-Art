// src/App.jsx
import React, { useState, useEffect } from 'react';
import Header from './components/layout/Header';
import PromptInput from './components/ui/PromptInput';
import ImageGrid from './components/images/ImageGrid';
import HistoryControls from './components/ui/HistoryControls';
import LoadingShimmer from './components/ui/LoadingShimmer';
import { generateMockImages, getWelcomeImages } from './utils/imageGenerator';
import { saveImages, loadImages } from './utils/localStorage';

function App() {
  const [images, setImages] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [currentPrompt, setCurrentPrompt] = useState('');

  useEffect(() => {
    const savedImages = loadImages();
    if (savedImages && savedImages.length > 0) {
      setImages(savedImages);
    } else {
      const demos = getWelcomeImages();
      setImages(demos);
      saveImages(demos);
    }
  }, []);

  useEffect(() => {
    if (images.length > 0) {
      saveImages(images);
    }
  }, [images]);

  const handleGenerate = async (userPrompt) => {
    if (!userPrompt.trim()) return;
    
    setIsLoading(true);
    setCurrentPrompt(userPrompt);
    
    setTimeout(() => {
      const newImages = generateMockImages(userPrompt, 4);
      setImages(prev => [...newImages, ...prev]);
      setIsLoading(false);
    }, 2000);
  };

  const handleClearHistory = () => {
    if (window.confirm('Clear all generated images? This cannot be undone.')) {
      const demos = getWelcomeImages();
      setImages(demos);
      saveImages(demos);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-pink-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse delay-1000"></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-blue-500 rounded-full mix-blend-multiply filter blur-3xl opacity-10 animate-pulse delay-700"></div>
      </div>

      <div className="relative z-10 container mx-auto px-4 py-4 md:py-8 max-w-7xl">
        <Header />
        
        <div className="mb-8 md:mb-10">
          <PromptInput onGenerate={handleGenerate} isLoading={isLoading} />
        </div>

        <div className="mb-6 flex justify-between items-center flex-wrap gap-3">
          <div className="text-sm text-gray-400">
            🎨 {images.length} {images.length === 1 ? 'masterpiece' : 'masterpieces'} in gallery
          </div>
          <HistoryControls onClearHistory={handleClearHistory} />
        </div>

        {isLoading && <LoadingShimmer prompt={currentPrompt} />}

        <ImageGrid images={images} setImages={setImages} />
      </div>
    </div>
  );
}

export default App;