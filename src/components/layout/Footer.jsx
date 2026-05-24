import React from 'react';

const Footer = () => {
  return (
    <footer className="mt-8 text-center text-gray-500 text-xs">
      <p>
        Data is saved locally in your browser • Made with 
        <i className="fas fa-heart text-red-400 mx-1"></i> 
        for music lovers
      </p>
      <p className="mt-2">
        <i className="fas fa-database mr-1"></i> 
        All data persists using localStorage
      </p>
    </footer>
  );
};

export default Footer;