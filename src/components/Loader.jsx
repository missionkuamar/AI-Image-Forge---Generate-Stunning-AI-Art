import React from 'react';

const Loader = () => {
  return (
    <div className="fixed inset-0 bg-netflix-dark flex items-center justify-center z-50">
      <div className="text-center">
        <div className="w-16 h-16 border-4 border-netflix-red border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
        <p className="text-netflix-red text-xl font-bold">Loading amazing content...</p>
      </div>
    </div>
  );
};

export default Loader;