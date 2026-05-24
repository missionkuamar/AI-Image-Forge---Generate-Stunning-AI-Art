// src/components/ui/LoadingShimmer.jsx
import React from 'react';
import { Loader2 } from 'lucide-react';

const LoadingShimmer = ({ prompt }) => {
  return (
    <div className="mb-8">
      <div className="mb-3 flex items-center gap-2">
        <Loader2 className="w-4 h-4 text-purple-400 animate-spin" />
        <p className="text-gray-300 text-sm font-medium">
          Generating "<span className="text-purple-300">{prompt}</span>" ...
        </p>
      </div>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
        {[1, 2, 3, 4].map((i) => (
          <div key={i} className="animate-pulse">
            <div className="bg-gray-700/50 rounded-xl aspect-square shimmer relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent shimmer"></div>
            </div>
            <div className="mt-3 space-y-2">
              <div className="h-3 bg-gray-700/50 rounded w-3/4 mx-auto shimmer"></div>
              <div className="h-2 bg-gray-700/50 rounded w-1/2 mx-auto shimmer"></div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default LoadingShimmer;