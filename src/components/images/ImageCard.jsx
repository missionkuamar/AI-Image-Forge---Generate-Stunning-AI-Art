// src/components/images/ImageCard.jsx
import React, { useState } from 'react';
import { Download, Trash2, Check } from 'lucide-react';

const ImageCard = ({ image, index, onDelete }) => {
  const [isHovered, setIsHovered] = useState(false);
  const [showCheck, setShowCheck] = useState(false);
  const [imgError, setImgError] = useState(false);

  const handleDownload = () => {
    const link = document.createElement('a');
    link.href = image.url;
    link.download = `ai-gen-${image.id}.png`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    
    setShowCheck(true);
    setTimeout(() => setShowCheck(false), 1500);
  };

  const handleDelete = () => {
    if (window.confirm('Remove this image from gallery?')) {
      onDelete(image.id);
    }
  };

  const fallbackImage = "https://picsum.photos/id/1/600/600";

  return (
    <div 
      className="group relative animate-fadeIn"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      style={{ animationDelay: `${index * 50}ms` }}
    >
      <div className="relative overflow-hidden rounded-xl bg-gray-800/50 backdrop-blur-sm border border-gray-700 hover:border-purple-500/50 transition-all duration-300">
        <div className="aspect-square relative overflow-hidden">
          <img 
            src={imgError ? fallbackImage : image.url} 
            alt={image.prompt}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            loading="lazy"
            onError={() => setImgError(true)}
          />
          
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
          
          <div className={`absolute bottom-3 left-3 right-3 flex justify-center gap-2 transition-all duration-300 ${isHovered ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2'}`}>
            <button
              onClick={handleDownload}
              className="flex items-center gap-1 px-3 py-1.5 bg-white/20 backdrop-blur-md hover:bg-white/30 rounded-lg text-white text-xs font-medium transition-all"
            >
              {showCheck ? <Check className="w-3 h-3" /> : <Download className="w-3 h-3" />}
              <span>{showCheck ? 'Saved!' : 'Download'}</span>
            </button>
            
            <button
              onClick={handleDelete}
              className="flex items-center gap-1 px-3 py-1.5 bg-red-500/60 backdrop-blur-md hover:bg-red-500/80 rounded-lg text-white text-xs font-medium transition-all"
            >
              <Trash2 className="w-3 h-3" />
              <span>Delete</span>
            </button>
          </div>
          
          <div className="absolute top-2 left-2 right-2">
            <div className="bg-black/60 backdrop-blur-md rounded-lg px-2 py-1">
              <p className="text-white text-xs truncate">{image.prompt}</p>
            </div>
          </div>
        </div>
        
        <div className="p-3 bg-gray-900/50">
          <div className="flex justify-between items-center text-xs text-gray-400">
            <span>AI Generated</span>
            <span>{new Date(image.timestamp).toLocaleDateString()}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ImageCard;